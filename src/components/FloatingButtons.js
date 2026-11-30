import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { useContent } from '../services/ContentProvider';
import { getAssistantEntries } from '../services/api';
import { ASSISTANT_KB } from '../data/assistant';
import { fillTemplate, findAnswer, prepare } from '../utils/assistantEngine';

// Assistant GNAH : fiches questions/réponses gérées dans l'administration (rubrique « Assistant »),
// choisies dans le navigateur par le moteur de recherche (aucune clé API, aucun coût par question).
// Sans connexion à l'API, la copie intégrée au site prend le relais.

const T = {
  title: { fr: 'Assistant GNAH', en: 'GNAH Assistant', es: 'Asistente GNAH', de: 'GNAH-Assistent', zh: 'GNAH 助手' },
  online: { fr: 'En ligne', en: 'Online', es: 'En línea', de: 'Online', zh: '在线' },
  ph: { fr: 'Posez votre question…', en: 'Ask your question…', es: 'Haga su pregunta…', de: 'Ihre Frage…', zh: '请输入您的问题…' },
  greet: {
    fr: "Bonjour ! Je suis l'assistant de **Groupe Ndoye Africa Holding**. Posez-moi vos questions sur la Résidence Moderne, nos villas, nos services, l'investissement, la plateforme ou l'immobilier au Sénégal.",
    en: "Hello! I am the **Groupe Ndoye Africa Holding** assistant. Ask me about the Modern Residence, our villas, our services, investment, the platform or real estate in Senegal.",
    es: "¡Hola! Soy el asistente de **Groupe Ndoye Africa Holding**. Pregúnteme sobre la Residencia Moderna, nuestras villas, nuestros servicios, la inversión, la plataforma o el sector inmobiliario en Senegal.",
    de: "Hallo! Ich bin der Assistent von **Groupe Ndoye Africa Holding**. Fragen Sie mich zur Modernen Residenz, unseren Villen, Leistungen, Investitionen, der Plattform oder zu Immobilien im Senegal.",
    zh: "您好！我是 **Groupe Ndoye Africa Holding** 的助手。您可以咨询现代住宅、别墅、我们的服务、投资、平台或塞内加尔房地产相关问题。",
  },
  notFound: {
    fr: "Je n'ai pas trouvé de réponse précise à cette question. Essayez de la reformuler, choisissez une suggestion ci-dessous, ou posez-la directement à un conseiller sur [WhatsApp]({{wa}}) ou au **{{fixe}}**.",
    en: "I couldn't find a precise answer to that question. Try rephrasing it, pick a suggestion below, or ask an advisor directly on [WhatsApp]({{wa}}) or at **{{fixe}}**.",
    es: "No encontré una respuesta precisa a esta pregunta. Intente reformularla, elija una sugerencia o pregunte directamente a un asesor por [WhatsApp]({{wa}}) o al **{{fixe}}**.",
    de: "Ich habe keine genaue Antwort auf diese Frage gefunden. Formulieren Sie sie anders, wählen Sie einen Vorschlag oder fragen Sie direkt einen Berater auf [WhatsApp]({{wa}}) oder unter **{{fixe}}**.",
    zh: "没有找到这个问题的准确答案。请换一种说法，选择下方的建议，或直接通过 [WhatsApp]({{wa}}) 或拨打 **{{fixe}}** 咨询顾问。",
  },
  related: { fr: 'Questions liées', en: 'Related questions', es: 'Preguntas relacionadas', de: 'Ähnliche Fragen', zh: '相关问题' },
  suggest: { fr: 'Suggestions', en: 'Suggestions', es: 'Sugerencias', de: 'Vorschläge', zh: '推荐问题' },
  wa: { fr: 'Continuer sur WhatsApp', en: 'Continue on WhatsApp', es: 'Continuar en WhatsApp', de: 'Weiter auf WhatsApp', zh: '在 WhatsApp 上继续' },
  close: { fr: 'Fermer', en: 'Close', es: 'Cerrar', de: 'Schließen', zh: '关闭' },
  send: { fr: 'Envoyer', en: 'Send', es: 'Enviar', de: 'Senden', zh: '发送' },
};
const tr = (key, lang) => T[key][lang] || T[key].fr;
const START = ['residence', 'villas', 'prix', 'investir', 'titre-foncier', 'contact'];

/** Texte enrichi minimal et sûr : **gras**, _italique_, [lien](url), listes « - ». Aucun HTML injecté. */
function inline(text, key, onNavigate) {
  const out = [];
  const re = /\*\*(.+?)\*\*|_(.+?)_|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0; let m; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={`${key}b${i++}`}>{m[1]}</strong>);
    else if (m[2]) out.push(<em key={`${key}i${i++}`}>{m[2]}</em>);
    else {
      const href = m[4];
      if (href.startsWith('/')) out.push(<Link key={`${key}l${i++}`} to={href} onClick={onNavigate}>{m[3]}</Link>);
      else if (/^(https:|tel:|mailto:)/.test(href)) out.push(<a key={`${key}a${i++}`} href={href} target="_blank" rel="noopener noreferrer">{m[3]}</a>);
      else out.push(m[3]);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function RichText({ text, onNavigate }) {
  const lines = String(text || '').split('\n');
  const blocks = [];
  let items = null;
  lines.forEach((line, n) => {
    const li = line.match(/^\s*[-•]\s+(.*)$/);
    if (li) { (items = items || []).push(<li key={n}>{inline(li[1], `l${n}`, onNavigate)}</li>); return; }
    if (items) { blocks.push(<ul key={`u${n}`}>{items}</ul>); items = null; }
    if (line.trim()) blocks.push(<p key={n}>{inline(line, `p${n}`, onNavigate)}</p>);
  });
  if (items) blocks.push(<ul key="uend">{items}</ul>);
  return <>{blocks}</>;
}

const RobotSVG = ({ size=24, color='currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="22" width="5" height="10" rx="2.5" fill={color} opacity=".7"/>
    <rect x="38" y="22" width="5" height="10" rx="2.5" fill={color} opacity=".7"/>
    <rect x="10" y="14" width="28" height="22" rx="5" fill="none" stroke={color} strokeWidth="2.2"/>
    <line x1="24" y1="14" x2="24" y2="7" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    <circle cx="24" cy="5.5" r="2.5" fill={color}/>
    <circle cx="18" cy="23" r="3.5" fill={color}/>
    <circle cx="30" cy="23" r="3.5" fill={color}/>
    <circle cx="19.2" cy="22" r="1.2" fill="white"/>
    <circle cx="31.2" cy="22" r="1.2" fill="white"/>
    <path d="M17 31.5 Q24 36 31 31.5" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none"/>
    <rect x="17" y="36" width="14" height="8" rx="3" fill="none" stroke={color} strokeWidth="2.2"/>
    <circle cx="21" cy="40" r="1.3" fill={color} opacity=".6"/>
    <circle cx="24" cy="40" r="1.3" fill={color} opacity=".6"/>
    <circle cx="27" cy="40" r="1.3" fill={color} opacity=".6"/>
    <line x1="17" y1="44" x2="15" y2="48" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    <line x1="31" y1="44" x2="33" y2="48" stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const WASvg = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export default function FloatingButtons() {
  const content = useContent();
  const { SITE } = content;
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [entries, setEntries] = useState(ASSISTANT_KB);
  const [lastCode, setLastCode] = useState('');
  const endRef = useRef(null);
  const loadedRef = useRef(false);
  const timerRef = useRef(null);

  // Fiches à jour depuis l'administration, chargées à la première ouverture (copie intégrée sinon).
  useEffect(() => {
    if (!open || loadedRef.current) return;
    loadedRef.current = true;
    let alive = true;
    getAssistantEntries()
      .then((list) => { if (alive && Array.isArray(list) && list.length >= 5) setEntries(list); })
      .catch(() => {});
    return () => { alive = false; };
  }, [open]);

  const index = useMemo(() => prepare(entries), [entries]);
  const byCode = useMemo(() => Object.fromEntries(entries.map((e) => [e.code, e])), [entries]);

  useEffect(() => {
    setMsgs([{ from: 'bot', kind: 'greet', suggestions: START }]);
    setLastCode('');
  }, [lang]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [msgs, typing]);
  useEffect(() => {
    const timer = timerRef;
    return () => clearTimeout(timer.current);
  }, []);

  const reply = (userText, forcedCode) => {
    setMsgs((p) => [...p, { from: 'user', text: userText }]);
    setTyping(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      let botMsg;
      if (forcedCode && byCode[forcedCode]) {
        const related = findAnswer(userText, index, { lastCode }).related.filter((e) => e.code !== forcedCode);
        botMsg = { from: 'bot', code: forcedCode, suggestions: related.map((e) => e.code) };
      } else {
        const r = findAnswer(userText, index, { lastCode });
        botMsg = r.entry
          ? { from: 'bot', code: r.entry.code, suggestions: r.related.map((e) => e.code) }
          : { from: 'bot', kind: 'notFound', suggestions: (r.related.length ? r.related.map((e) => e.code) : START).slice(0, 4) };
      }
      if (botMsg.code) setLastCode(botMsg.code);
      setTyping(false);
      setMsgs((p) => [...p, botMsg]);
    }, 450 + Math.random() * 400);
  };

  const send = () => {
    const txt = input.trim().slice(0, 500);
    if (!txt || typing) return;
    setInput('');
    reply(txt);
  };

  const ask = (code) => {
    const e = byCode[code];
    if (!e || typing) return;
    reply(e.question?.[lang] || e.question?.fr || code, code);
  };

  const textOf = (m) => {
    if (m.kind === 'greet') return tr('greet', lang);
    if (m.kind === 'notFound') return fillTemplate(tr('notFound', lang), content, lang);
    const e = byCode[m.code];
    return e ? fillTemplate(e.answer?.[lang] || e.answer?.fr || '', content, lang) : '';
  };

  const waText = typeof SITE.waMsg === 'object' ? (SITE.waMsg[lang] || SITE.waMsg.fr) : SITE.waMsg;
  const waUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(waText || '')}`;
  // « Continuer sur WhatsApp » reprend la dernière question du visiteur.
  const lastUser = [...msgs].reverse().find((m) => m.from === 'user');
  const waContinue = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent([waText, lastUser?.text].filter(Boolean).join('\n\n'))}`;
  const closeChat = () => setOpen(false);

  return (
    <>
      {open && (
        <div className="ai-chat" role="dialog" aria-label={tr('title', lang)}>
          <div className="ai-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ color: 'var(--navy)' }}><RobotSVG size={28} color="var(--navy)" /></div>
              <div>
                <div className="ai-header-title">{tr('title', lang)}</div>
                <div className="ai-online"><span />{tr('online', lang)}</div>
              </div>
            </div>
            <button className="ai-close" onClick={closeChat} aria-label={tr('close', lang)}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          </div>

          <div className="ai-msgs" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`ai-turn ${m.from}`}>
                <div className={`ai-msg ${m.from}`}>
                  {m.from === 'user' ? m.text : <RichText text={textOf(m)} onNavigate={closeChat} />}
                </div>
                {m.from === 'bot' && i === msgs.length - 1 && !typing && m.suggestions?.length > 0 && (
                  <div className="ai-suggest">
                    <div className="ai-suggest__label">{tr(m.kind === 'greet' ? 'suggest' : 'related', lang)}</div>
                    {m.suggestions.map((c) => byCode[c]).filter(Boolean).slice(0, 4).map((e) => (
                      <button key={e.code} type="button" className="ai-chip" onClick={() => ask(e.code)}>
                        {e.question?.[lang] || e.question?.fr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="ai-msg bot ai-typing">
                {[0, 1, 2].map((i) => <span key={i} style={{ animationDelay: `${i * 0.18}s` }} />)}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="ai-input-row">
            <input className="ai-input" value={input} maxLength={500} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()} placeholder={tr('ph', lang)} aria-label={tr('ph', lang)} />
            <button className="ai-send" onClick={send} disabled={typing || !input.trim()} aria-label={tr('send', lang)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
            </button>
          </div>

          <a className="ai-wa" href={waContinue} target="_blank" rel="noopener noreferrer">
            <WASvg />{tr('wa', lang)}
          </a>
        </div>
      )}

      <div className="float-ai">
        <button className="float-btn float-btn-ai" onClick={() => setOpen((o) => !o)} title={tr('title', lang)} aria-label={tr('title', lang)} aria-expanded={open}>
          <RobotSVG size={26} color="var(--gold)" />
        </button>
      </div>

      <div className="float-wa">
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="float-btn float-btn-wa" title="WhatsApp" aria-label="WhatsApp">
          <WASvg />
        </a>
      </div>
    </>
  );
}
