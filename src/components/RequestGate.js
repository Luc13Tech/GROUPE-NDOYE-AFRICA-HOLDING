import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLang } from '../hooks/useLang';
import { postRequest, readProfile, registerUser, saveProfile } from '../services/visitors';

/**
 * Envoi des formulaires du site vers l'administration (rubrique « Demandes »).
 * À la première demande, le visiteur crée son compte express (nom, e-mail, téléphone, pays,
 * consentement), sans mot de passe ; ses informations préremplissent ensuite les formulaires.
 */
const RequestContext = createContext(null);

const T = {
  title: ['Créez votre compte', 'Create your account', 'Cree su cuenta', 'Konto erstellen', '创建您的账户'],
  intro: [
    'Inscription rapide, sans mot de passe : ces informations nous permettent de vous répondre par e-mail.',
    'Quick sign-up, no password: these details let us reply to you by e-mail.',
    'Registro rápido, sin contraseña: estos datos nos permiten responderle por correo.',
    'Schnelle Anmeldung ohne Passwort: So können wir Ihnen per E-Mail antworten.',
    '快速注册，无需密码：我们将通过电子邮件回复您。',
  ],
  name: ['Nom complet', 'Full name', 'Nombre completo', 'Vollständiger Name', '姓名'],
  email: ['Adresse e-mail', 'E-mail address', 'Correo electrónico', 'E-Mail-Adresse', '电子邮箱'],
  phone: ['Téléphone (WhatsApp)', 'Phone (WhatsApp)', 'Teléfono (WhatsApp)', 'Telefon (WhatsApp)', '电话（WhatsApp）'],
  country: ['Pays', 'Country', 'País', 'Land', '国家'],
  consent: [
    'J’accepte que Groupe Ndoye Africa Holding conserve ces informations pour traiter mes demandes et me recontacter.',
    'I agree that Groupe Ndoye Africa Holding keeps this information to handle my requests and contact me.',
    'Acepto que Groupe Ndoye Africa Holding conserve estos datos para tramitar mis solicitudes y contactarme.',
    'Ich bin einverstanden, dass Groupe Ndoye Africa Holding diese Angaben zur Bearbeitung meiner Anfragen speichert.',
    '我同意 Groupe Ndoye Africa Holding 保存这些信息以处理我的请求并与我联系。',
  ],
  submit: ['Créer mon compte et envoyer', 'Create my account and send', 'Crear mi cuenta y enviar', 'Konto erstellen und senden', '创建账户并发送'],
  cancel: ['Annuler', 'Cancel', 'Cancelar', 'Abbrechen', '取消'],
  required: ['Indiquez votre nom et une adresse e-mail valide.', 'Please enter your name and a valid e-mail address.', 'Indique su nombre y un correo válido.', 'Bitte Namen und gültige E-Mail angeben.', '请填写姓名和有效的电子邮箱。'],
  needConsent: ['Cochez la case de consentement pour continuer.', 'Please tick the consent box to continue.', 'Marque la casilla de consentimiento.', 'Bitte stimmen Sie zu, um fortzufahren.', '请勾选同意框以继续。'],
  sending: ['Envoi…', 'Sending…', 'Enviando…', 'Senden…', '发送中…'],
};
const L = ['fr', 'en', 'es', 'de', 'zh'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function RequestProvider({ children }) {
  const { lang } = useLang();
  const [modal, setModal] = useState(null); // { contact, resolve, reject }
  const t = (k) => T[k][Math.max(0, L.indexOf(lang))] || T[k][0];

  const send = useCallback(async ({ type, subject = '', message = '', fields = [], contact = {} }) => {
    const profile = readProfile();
    let who = {
      name: (contact.name || profile?.name || '').trim(),
      email: (contact.email || profile?.email || '').trim(),
      phone: (contact.phone || profile?.phone || '').trim(),
      country: (contact.country || profile?.country || '').trim(),
    };
    if (!profile) {
      // Première demande : inscription express (le visiteur vérifie et complète ses informations).
      who = await new Promise((resolve, reject) => setModal({ contact: who, resolve, reject }));
    }
    const res = await postRequest({ type, subject, message, fields: fields.filter((f) => f && String(f.value ?? '').trim()).map((f) => ({ label: f.label, value: String(f.value) })), contact: who, page: window.location.pathname, lang });
    return res.ref;
  }, [lang]);

  return (
    <RequestContext.Provider value={send}>
      {children}
      {modal && <RegisterModal t={t} lang={lang} initial={modal.contact}
        onDone={(c) => { setModal(null); modal.resolve(c); }}
        onCancel={() => { setModal(null); const e = new Error('cancelled'); e.cancelled = true; modal.reject(e); }} />}
    </RequestContext.Provider>
  );
}

export function useRequest() {
  const send = useContext(RequestContext);
  if (!send) throw new Error('useRequest doit être utilisé dans RequestProvider.');
  return send;
}

/** Informations du compte express, pour préremplir les formulaires. */
export function useProfile() {
  const [p] = useState(() => readProfile());
  return p;
}

function RegisterModal({ t, lang, initial, onDone, onCancel }) {
  const [c, setC] = useState(initial);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const first = useRef(null);
  useEffect(() => {
    first.current?.focus();
    const key = (e) => { if (e.key === 'Escape' && !busy) onCancel(); };
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [busy, onCancel]);

  const submit = async (e) => {
    e.preventDefault();
    const contact = { name: c.name.trim(), email: c.email.trim().toLowerCase(), phone: c.phone.trim(), country: c.country.trim() };
    if (contact.name.length < 2 || !EMAIL_RE.test(contact.email)) return setError(t('required'));
    if (!consent) return setError(t('needConsent'));
    setBusy(true); setError('');
    try {
      await registerUser(contact, lang);
      saveProfile(contact);
      onDone(contact);
    } catch (err) {
      setError(err.details?.map((d) => d.message).join(' ') || err.message);
      setBusy(false);
    }
  };

  const field = (key, label, type = 'text', required = false, ref) => (
    <label style={{ display:'block', marginBottom:14 }}>
      <span style={{ display:'block', fontSize:'.78rem', letterSpacing:'.08em', textTransform:'uppercase', color:'var(--text-soft)', marginBottom:6 }}>{label}{required ? ' *' : ''}</span>
      <input ref={ref} type={type} value={c[key]} required={required} autoComplete={{ name:'name', email:'email', phone:'tel', country:'country-name' }[key]}
        onChange={(e) => setC({ ...c, [key]: e.target.value })}
        style={{ width:'100%', padding:'12px 14px', border:'1px solid var(--line)', background:'#fff', font:'1rem var(--font)', color:'var(--text)', outline:'none', borderRadius:'var(--radius)' }} />
    </label>
  );

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="rg-title" onClick={(e) => { if (e.target === e.currentTarget && !busy) onCancel(); }}
      style={{ position:'fixed', inset:0, zIndex:100000, background:'rgba(5,8,16,.72)', backdropFilter:'blur(4px)', display:'flex', alignItems:'center', justifyContent:'center', padding:16, overflowY:'auto' }}>
      <form onSubmit={submit} style={{ width:'min(480px, 100%)', background:'var(--ivory)', borderTop:'3px solid var(--terra)', borderRadius:'var(--radius)', padding:'30px 28px', boxShadow:'0 30px 80px rgba(0,0,0,.4)', maxHeight:'calc(100vh - 32px)', overflowY:'auto', fontFamily:'var(--font)', color:'var(--text)' }}>
        <h2 id="rg-title" style={{ fontFamily:'var(--font)', fontSize:'1.6rem', fontWeight:400, color:'var(--ink)', margin:'0 0 8px' }}>{t('title')}</h2>
        <p style={{ fontSize:'.95rem', color:'var(--text-soft)', lineHeight:1.6, margin:'0 0 20px' }}>{t('intro')}</p>
        {field('name', t('name'), 'text', true, first)}
        {field('email', t('email'), 'email', true)}
        {field('phone', t('phone'), 'tel')}
        {field('country', t('country'))}
        <label style={{ display:'flex', gap:10, alignItems:'flex-start', fontSize:'.88rem', color:'var(--text-soft)', lineHeight:1.55, margin:'4px 0 16px', cursor:'pointer' }}>
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop:4, accentColor:'var(--terra)' }} />
          <span>{t('consent')}</span>
        </label>
        {error && <p role="alert" style={{ color:'#b3452f', fontSize:'.82rem', margin:'0 0 14px' }}>{error}</p>}
        <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
          <button type="submit" className="btn" disabled={busy} style={{ flex:'1 1 220px', cursor:busy ? 'wait' : 'pointer', opacity:busy ? .7 : 1 }}>
            {busy ? t('sending') : t('submit')}
          </button>
          <button type="button" className="btn btn--ghost" disabled={busy} onClick={onCancel}>
            {t('cancel')}
          </button>
        </div>
      </form>
    </div>
  );
}
