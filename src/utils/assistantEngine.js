// Moteur de l'assistant GNAH — 100 % dans le navigateur, sans clé API ni coût par question.
// 1) prepare(entries) : indexe les fiches (mots-clés + questions, toutes langues).
// 2) findAnswer(question, index, context) : choisit la meilleure fiche (accents, pluriels, fautes de frappe, suite de conversation).
// 3) fillTemplate(texte, contenu, langue) : remplace les repères {{…}} par le contenu à jour du site.

const LANGS = ['fr', 'en', 'es', 'de', 'zh'];
const CJK = /[㐀-鿿]/;

const STOP = new Set((
  // français
  'a au aux avec ce ces cet cette c ca d dans de des du elle en est et etre il ils je j l la le les leur lui m ma mais me mes moi mon n ne nos notre nous on ou par pas pour qu que quel quelle quelles quels qui s sa se ses si son sont sur t ta te tes toi ton tu un une vos votre vous y '
  + 'est-ce estce comment svp stp peux peut pouvez puis voudrais veux souhaite aimerais faire fait avoir ai avez sais savoir dire dites '
  // anglais
  + 'the an and or of to in on at as for is are be was were it its this that these those i you he she we they my your our me us do does did can could would should will what which who whom how why when where please tell about with from have has '
  // espagnol
  + 'el los las del un una unos unas y o en para por con es son que como cual cuales quien donde cuando porque mi tu su sus nuestro puedo puede quiero hay me te se lo '
  // allemand
  + 'der die das den dem des ein eine einen einem und oder zu im ist sind wie was wer wo wann warum ich du sie wir ihr mein dein unser kann konnen mochte bitte mit von fur auf es'
).split(/\s+/).filter(Boolean));

/** Minuscules, sans accents ni ponctuation (garde les caractères chinois). */
export function norm(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .replace(/['’`´]/g, ' ')
    .replace(/[^a-z0-9㐀-鿿+]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Racine légère : retire pluriels et terminaisons fréquentes (fr/en/es/de). */
export function stem(w) {
  if (w.length <= 3 || CJK.test(w)) return w;
  let s = w;
  for (const suf of ['ements', 'ement', 'ations', 'ation', 'iones', 'ungen', 'ments', 'ment', 'ions', 'ion', 'ung', 'ies', 'es', 's', 'x', 'e', 'en', 'er']) {
    if (s.length - suf.length >= 4 && s.endsWith(suf)) { s = s.slice(0, -suf.length); break; }
  }
  return s;
}

export function tokens(s) {
  return norm(s).split(' ').filter((w) => w && !STOP.has(w)).map(stem);
}

/** Distance d'édition bornée (au-delà de `max`, renvoie max + 1). */
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** Deux racines se correspondent-elles (égalité, préfixe, faute de frappe) ? */
function close(q, k) {
  if (q === k) return 1;
  if (k.length >= 4 && q.length >= 4 && (q.startsWith(k) || k.startsWith(q))) return 0.9;
  if (k.length >= 5 && q.length >= 4) {
    const tol = k.length >= 8 ? 2 : 1;
    if (lev(q, k, tol) <= tol) return 0.8;
  }
  return 0;
}

const splitKeywords = (kw) => (Array.isArray(kw) ? kw : String(kw || '').split(','))
  .map((k) => norm(k)).filter(Boolean);

/** Indexe les fiches une fois pour toutes. */
export function prepare(entries) {
  return (entries || [])
    .filter((e) => e && e.code && e.answer && (e.answer.fr || Object.values(e.answer).some(Boolean)))
    .map((e) => {
      const phrases = splitKeywords(e.keywords).map((p) => ({ text: p, cjk: CJK.test(p), toks: tokens(p) }));
      const qtoks = new Set(LANGS.flatMap((l) => tokens(e.question?.[l] || '')));
      const ktoks = [...new Set(phrases.flatMap((p) => (p.cjk ? [] : p.toks)))];
      return { entry: e, phrases, qtoks, ktoks };
    });
}

function scoreOne(item, qn, qtoks) {
  const padded = ` ${qn} `;
  // 1) Phrases-clés trouvées telles quelles : plus la phrase est longue, plus elle compte.
  const exact = [];
  for (const p of item.phrases) {
    if (p.cjk) { if (qn.includes(p.text)) exact.push(2 + Math.min(p.text.length, 6) * 0.4); continue; }
    if (padded.includes(` ${p.text} `)) exact.push(1 + p.text.split(' ').length * 1.2);
  }
  exact.sort((a, b) => b - a);
  let s = exact.length ? exact[0] + 0.3 * exact.slice(1).reduce((a, b) => a + b, 0) : 0;
  // 2) Couverture : chaque mot de la question compte une seule fois (accents, pluriels, fautes tolérés).
  for (const q of qtoks) {
    let best = 0;
    for (const k of item.ktoks) { const c = close(q, k); if (c > best) best = c; if (best === 1) break; }
    s += best;
  }
  // 3) Mots de la question type (faible poids).
  let qh = 0;
  for (const q of qtoks) if (item.qtoks.has(q)) qh++;
  s += Math.min(qh, 4) * 0.35;
  return s;
}

/**
 * Cherche la meilleure fiche.
 * @param {string} question
 * @param {ReturnType<typeof prepare>} index
 * @param {{ lastCode?: string }} context  sujet précédent, pour les questions de suite (« et la F5 ? »)
 * @returns {{ entry: object|null, score: number, related: object[] }}
 */
export function findAnswer(question, index, context = {}) {
  const qn = norm(question);
  const qtoks = tokens(question);
  if (!qn) return { entry: null, score: 0, related: [] };
  const last = context.lastCode && index.find((i) => i.entry.code === context.lastCode);
  const shortFollowUp = qtoks.length <= 3;

  const scored = index.map((item) => {
    let s = scoreOne(item, qn, qtoks);
    // Question de suite : même catégorie que le sujet précédent.
    if (last && shortFollowUp && s > 0 && item.entry.category === last.entry.category) s += 0.6;
    // Les fiches de politesse ne doivent pas l'emporter sur une vraie question.
    if (item.entry.category === 'conversation' && qtoks.some((q) => !item.ktoks.some((k) => close(q, k)))) s *= 0.55;
    return { item, s };
  }).sort((a, b) => b.s - a.s);

  const best = scored[0];
  // Seuil adapté à la longueur : un seul mot bien reconnu (même avec une faute) suffit.
  const THRESHOLD = Math.min(1.9, 0.85 * Math.max(1, qtoks.length));
  const ok = best && best.s >= THRESHOLD;
  const chosen = ok ? best.item.entry : null;
  const related = [];
  for (const { item, s } of scored.slice(ok ? 1 : 0)) {
    if (related.length >= 3) break;
    if (s < 1.2) break;
    if (item.entry.category === 'conversation') continue;
    related.push(item.entry);
  }
  if (chosen && related.length < 3) {
    for (const item of index) {
      if (related.length >= 3) break;
      const e = item.entry;
      if (e.code !== chosen.code && e.category === chosen.category && e.category !== 'conversation' && !related.includes(e)) related.push(e);
    }
  }
  return { entry: chosen, score: best ? best.s : 0, related };
}

// ───────────────────── Remplissage des repères {{…}} ─────────────────────

const pickL = (v, lang) => (v && typeof v === 'object' ? v[lang] || v.fr || '' : v || '');
const block = (o, lang) => (o && (o[lang] || o.fr)) || {};

const LABELS = {
  terrain: { fr: 'Terrain', en: 'Plot', es: 'Terreno', de: 'Grundstück', zh: '地块' },
  bati: { fr: 'Surface bâtie', en: 'Built area', es: 'Superficie construida', de: 'Wohnfläche', zh: '建筑面积' },
  rooms: { fr: 'Pièces', en: 'Rooms', es: 'Estancias', de: 'Räume', zh: '房间' },
  points: { fr: 'Points forts', en: 'Highlights', es: 'Puntos fuertes', de: 'Highlights', zh: '亮点' },
  book: { fr: 'Voir en 3D sur l’[Accueil](/) · Réserver sur la page [Projets](/projets) · Prix sur [WhatsApp]({{wa}})', en: 'See it in 3D on the [Home](/) page · Book on the [Projects](/projets) page · Price on [WhatsApp]({{wa}})', es: 'Véala en 3D en el [Inicio](/) · Reserve en [Proyectos](/projets) · Precio por [WhatsApp]({{wa}})', de: 'In 3D auf der [Startseite](/) · Reservieren unter [Projekte](/projets) · Preis über [WhatsApp]({{wa}})', zh: '在[首页](/)查看 3D · 在[项目](/projets)页面预订 · 价格请咨询 [WhatsApp]({{wa}})' },
  unknown: { fr: 'Ce modèle n’est pas présenté sur le site pour le moment. Voir les [Projets](/projets).', en: 'This model is not shown on the site at the moment. See [Projects](/projets).', es: 'Este modelo no figura en el sitio por el momento. Vea [Proyectos](/projets).', de: 'Dieses Modell wird derzeit nicht auf der Website gezeigt. Siehe [Projekte](/projets).', zh: '该户型目前未在网站展示。请查看[项目](/projets)。' },
};
const L = (k, lang) => LABELS[k][lang] || LABELS[k].fr;

function villaDetails(v, lang) {
  if (!v) return L('unknown', lang);
  const b = block(v, lang);
  const lines = [`**${b.name || v.code || v.id}**${b.standing ? ` — ${b.standing}` : ''}`];
  if (v.surface) lines.push(`- ${L('terrain', lang)} : ${v.surface}`);
  if (v.bati) lines.push(`- ${L('bati', lang)} : ${v.bati}`);
  const rooms = (v.rooms || []).map((r) => `${pickL(r, lang) || r.fr} ${r.val || ''}`.trim()).filter(Boolean);
  if (rooms.length) lines.push(`- ${L('rooms', lang)} : ${rooms.join(', ')}`);
  const feats = (v.features && (v.features[lang] || v.features.fr)) || [];
  if (feats.length) lines.push(`- ${L('points', lang)} : ${feats.join(', ')}`);
  lines.push(L('book', lang));
  return lines.join('\n');
}

const list = (items) => items.filter(Boolean).map((x) => `- ${x}`).join('\n');

/** Remplace les repères par le contenu à jour (données de l'administration, sinon données intégrées). */
export function fillTemplate(text, content = {}, lang = 'fr') {
  const SITE = content.SITE || {};
  const waText = pickL(SITE.waMsg, lang);
  const wa = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}${waText ? `?text=${encodeURIComponent(waText)}` : ''}` : '/contact';
  const villas = content.VILLA_TYPES || [];
  const map = {
    fixe: SITE.phoneFixed || '',
    whatsapp: SITE.phone || '',
    email: SITE.email || '',
    adresse: SITE.address_fr || 'Almadies, Dakar',
    maps: SITE.mapsUrl || '/contact',
    wa,
    services: () => list((content.SERVICES || []).map((s) => block(s, lang).title && `**${block(s, lang).title}**`)),
    partenaires: () => list((content.PARTNERS_WORLD || []).map((p) => { const b = block(p, lang); return b.country && `**${b.country}** : ${b.focus || ''}`.trim(); })),
    afrique: () => (content.AFRICA_PARTNERS || []).map((a) => (typeof a === 'string' ? a : a?.name)).filter(Boolean).join(', '),
    entreprises: () => list((content.COMPANIES || []).filter((c) => c.active !== false).map((c) => c.name && `**${c.name}**${c.sector ? ` — ${pickL(c.sector, lang)}` : ''}`)),
    villas: () => list(villas.map((v) => { const b = block(v, lang); return `**${b.name || v.id}**${b.standing ? ` (${b.standing})` : ''} — ${L('terrain', lang).toLowerCase()} ${v.surface || '—'}, ${L('bati', lang).toLowerCase()} ${v.bati || '—'}`; })),
    capacite: () => list((content.INVEST_CAPACITY || []).map((c) => `**${pickL(c, lang)}** : ${c.range || ''}`)),
    operations: () => list((content.OPERATIONS || []).map((o) => `**${pickL(o, lang)}** (${o.country || ''}) — ${o.value || ''}`)),
    engagements: () => list((content.COMMITMENTS || []).map((c) => { const b = block(c, lang); return b.title && `**${b.title}** : ${b.desc || ''}`; })),
    commodites: () => list((content.AMENITIES || []).map((a) => { const b = block(a, lang); return b.t && `**${b.t}** : ${b.d || ''}`; })),
    lotissement: () => list(((content.LOTISSEMENT && (content.LOTISSEMENT[lang] || content.LOTISSEMENT.fr)) || {}).items?.map((i) => `**${i.t}** : ${i.d}`) || []),
  };
  // Deux passes : un repère peut en contenir d'autres (ex. {{villa:f3}} → {{wa}}).
  let out = String(text || '');
  for (let pass = 0; pass < 2; pass++) {
    out = out.replace(/\{\{\s*([a-z]+)(?::([a-z0-9-]+))?\s*\}\}/gi, (m, key, arg) => {
      if (key === 'villa') return villaDetails(villas.find((v) => (v.id || v.code) === arg), lang);
      const v = map[key];
      if (v === undefined) return '';
      return typeof v === 'function' ? v() : v;
    });
  }
  return out;
}
