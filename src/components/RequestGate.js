import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import {
  clearProfile,
  clientMe,
  logoutClient,
  postRequest,
  readProfile,
  registerUser,
  requestCode,
  saveProfile,
  verifyCode,
} from '../services/visitors';

/**
 * Compte client du site.
 * - Icône de compte (menu) : créer un compte ou se connecter avec un code reçu par e-mail.
 * - Formulaires : à la première demande, inscription express (sans mot de passe) ; la demande part
 *   aussitôt dans l'administration (rubrique « Demandes »), puis le code permet d'ouvrir « Mon espace ».
 */
const AccountContext = createContext(null);
const L = ['fr', 'en', 'es', 'de', 'zh'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const T = {
  tabRegister: ['Créer un compte', 'Create an account', 'Crear una cuenta', 'Konto erstellen', '创建账户'],
  tabLogin: ['Se connecter', 'Sign in', 'Iniciar sesión', 'Anmelden', '登录'],
  titleGate: ['Avant d’envoyer votre demande', 'Before sending your request', 'Antes de enviar su solicitud', 'Bevor Sie Ihre Anfrage senden', '发送申请之前'],
  introRegister: [
    'Inscription rapide, sans mot de passe : ces informations nous permettent de vous répondre par e-mail.',
    'Quick sign-up, no password: these details let us reply to you by e-mail.',
    'Registro rápido, sin contraseña: estos datos nos permiten responderle por correo.',
    'Schnelle Anmeldung ohne Passwort: So können wir Ihnen per E-Mail antworten.',
    '快速注册，无需密码：我们将通过电子邮件回复您。',
  ],
  introLogin: [
    'Saisissez l’adresse e-mail de votre compte : nous vous envoyons un code de connexion à 6 chiffres.',
    'Enter your account e-mail address: we will send you a 6-digit sign-in code.',
    'Introduzca el correo de su cuenta: le enviaremos un código de 6 cifras.',
    'Geben Sie die E-Mail-Adresse Ihres Kontos ein: Wir senden Ihnen einen 6-stelligen Code.',
    '请输入您账户的电子邮箱：我们将发送 6 位数登录验证码。',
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
  submitGate: ['Créer mon compte et envoyer', 'Create my account and send', 'Crear mi cuenta y enviar', 'Konto erstellen und senden', '创建账户并发送'],
  submitRegister: ['Créer mon compte', 'Create my account', 'Crear mi cuenta', 'Konto erstellen', '创建我的账户'],
  sendCode: ['Recevoir mon code', 'Send me a code', 'Recibir mi código', 'Code erhalten', '获取验证码'],
  codeTitle: ['Vérifiez vos e-mails', 'Check your e-mail', 'Revise su correo', 'Prüfen Sie Ihre E-Mails', '请查收邮件'],
  codeIntro: [
    'Saisissez le code à 6 chiffres envoyé à',
    'Enter the 6-digit code sent to',
    'Introduzca el código de 6 cifras enviado a',
    'Geben Sie den 6-stelligen Code ein, gesendet an',
    '请输入发送至以下邮箱的 6 位验证码：',
  ],
  codeHint: [
    'Pensez à regarder dans les courriers indésirables. Le code est valable 10 minutes.',
    'Remember to check your spam folder. The code is valid for 10 minutes.',
    'Revise también la carpeta de spam. El código es válido 10 minutos.',
    'Schauen Sie auch im Spam-Ordner nach. Der Code ist 10 Minuten gültig.',
    '请同时检查垃圾邮件文件夹。验证码 10 分钟内有效。',
  ],
  code: ['Code reçu', 'Code received', 'Código recibido', 'Erhaltener Code', '验证码'],
  verify: ['Ouvrir mon espace', 'Open my account', 'Abrir mi espacio', 'Meinen Bereich öffnen', '进入我的空间'],
  verifyGate: ['Me connecter et envoyer', 'Sign in and send', 'Conectarme y enviar', 'Anmelden und senden', '登录并发送'],
  resend: ['Renvoyer le code', 'Resend the code', 'Reenviar el código', 'Code erneut senden', '重新发送验证码'],
  resent: ['Un nouveau code a été envoyé.', 'A new code has been sent.', 'Se ha enviado un nuevo código.', 'Ein neuer Code wurde gesendet.', '新验证码已发送。'],
  otherEmail: ['Changer d’adresse', 'Use another address', 'Cambiar de dirección', 'Andere Adresse', '更换邮箱'],
  later: ['Plus tard', 'Later', 'Más tarde', 'Später', '稍后'],
  sentOk: ['Votre demande a bien été envoyée', 'Your request has been sent', 'Su solicitud ha sido enviada', 'Ihre Anfrage wurde gesendet', '您的申请已发送'],
  sentNext: [
    'Pour suivre vos demandes dans votre espace client, saisissez le code reçu par e-mail.',
    'To follow your requests in your client area, enter the code received by e-mail.',
    'Para seguir sus solicitudes en su espacio de cliente, introduzca el código recibido por correo.',
    'Um Ihre Anfragen im Kundenbereich zu verfolgen, geben Sie den per E-Mail erhaltenen Code ein.',
    '如需在客户空间跟踪您的申请，请输入邮件中收到的验证码。',
  ],
  created: ['Votre compte est créé.', 'Your account has been created.', 'Su cuenta ha sido creada.', 'Ihr Konto wurde erstellt.', '您的账户已创建。'],
  mailOff: [
    'La connexion par e-mail sera activée très prochainement. Vos demandes sont bien enregistrées.',
    'Sign-in by e-mail will be available very soon. Your requests are recorded.',
    'El acceso por correo estará disponible muy pronto. Sus solicitudes están registradas.',
    'Die Anmeldung per E-Mail ist in Kürze verfügbar. Ihre Anfragen sind gespeichert.',
    '邮箱登录即将开通。您的申请已被记录。',
  ],
  ref: ['Réf.', 'Ref.', 'Ref.', 'Ref.', '编号'],
  close: ['Fermer', 'Close', 'Cerrar', 'Schließen', '关闭'],
  cancel: ['Annuler', 'Cancel', 'Cancelar', 'Abbrechen', '取消'],
  required: ['Indiquez votre nom et une adresse e-mail valide.', 'Please enter your name and a valid e-mail address.', 'Indique su nombre y un correo válido.', 'Bitte Namen und gültige E-Mail angeben.', '请填写姓名和有效的电子邮箱。'],
  badEmail: ['Adresse e-mail invalide.', 'Invalid e-mail address.', 'Correo no válido.', 'Ungültige E-Mail-Adresse.', '电子邮箱无效。'],
  badCode: ['Le code doit contenir 6 chiffres.', 'The code must have 6 digits.', 'El código debe tener 6 cifras.', 'Der Code muss 6 Ziffern haben.', '验证码须为 6 位数字。'],
  needConsent: ['Cochez la case de consentement pour continuer.', 'Please tick the consent box to continue.', 'Marque la casilla de consentimiento.', 'Bitte stimmen Sie zu, um fortzufahren.', '请勾选同意框以继续。'],
  sending: ['Envoi…', 'Sending…', 'Enviando…', 'Senden…', '发送中…'],
  network: ['Connexion impossible pour le moment. Réessayez dans un instant.', 'Unable to connect right now. Please try again shortly.', 'No se pudo conectar. Inténtelo de nuevo.', 'Verbindung derzeit nicht möglich. Bitte später erneut versuchen.', '暂时无法连接，请稍后重试。'],
};
const tOf = (lang) => (k) => T[k][Math.max(0, L.indexOf(lang))] || T[k][0];
const errText = (err, t) => (err?.details?.map((d) => d.message).join(' ') || (err?.status ? err.message : t('network')));

export function RequestProvider({ children }) {
  const { lang } = useLang();
  const t = tOf(lang);
  const [account, setAccount] = useState({ loading: true, user: null, requests: [], mailEnabled: true });
  const [modal, setModal] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const me = await clientMe();
      setAccount({ loading: false, user: me.user || null, requests: me.requests || [], mailEnabled: me.mailEnabled !== false });
      if (me.user) saveProfile(me.user);
      return me.user || null;
    } catch {
      setAccount((a) => ({ ...a, loading: false }));
      return null;
    }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  const logout = useCallback(async () => {
    try { await logoutClient(); } catch { /* le cookie expirera de lui-même */ }
    clearProfile();
    setAccount((a) => ({ ...a, user: null, requests: [] }));
  }, []);

  /** Ouvre la fenêtre de compte depuis l'icône du menu. */
  const openAccount = useCallback((tab) => {
    setModal({ context: 'icon', tab: tab || (readProfile() ? 'login' : 'register'), step: 'form' });
  }, []);

  const send = useCallback(async ({ type, subject = '', message = '', fields = [], contact = {} }) => {
    const profile = account.user || readProfile();
    let who = {
      name: (contact.name || profile?.name || '').trim(),
      email: (contact.email || profile?.email || '').trim(),
      phone: (contact.phone || profile?.phone || '').trim(),
      country: (contact.country || profile?.country || '').trim(),
    };
    let after = null;
    if (!profile) {
      // Première demande : inscription express (ou connexion pour un client qui a déjà un compte).
      const res = await new Promise((resolve, reject) => setModal({ context: 'gate', tab: 'register', step: 'form', prefill: who, resolve, reject }));
      who = res.contact;
      after = res;
    }
    const out = await postRequest({
      type,
      subject,
      message,
      fields: fields.filter((f) => f && String(f.value ?? '').trim()).map((f) => ({ label: f.label, value: String(f.value) })),
      contact: who,
      page: window.location.pathname,
      lang,
    });
    if (after?.codeSent) setModal({ context: 'after', tab: 'login', step: 'code', email: who.email, ref: out.ref });
    else setModal(null);
    refresh();
    return out.ref;
  }, [account.user, lang, refresh]);

  const value = useMemo(() => ({ ...account, refresh, logout, openAccount, send }), [account, refresh, logout, openAccount, send]);

  return (
    <AccountContext.Provider value={value}>
      {children}
      {modal && (
        <AccountModal
          key={`${modal.context}-${modal.step}`}
          t={t}
          lang={lang}
          modal={modal}
          setModal={setModal}
          onLoggedIn={async () => { await refresh(); }}
        />
      )}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error('useAccount doit être utilisé dans RequestProvider.');
  return ctx;
}

export function useRequest() {
  return useAccount().send;
}

/** Coordonnées du client (compte connecté, sinon inscription express mémorisée) pour préremplir les formulaires. */
export function useProfile() {
  const { user } = useAccount();
  const [stored] = useState(() => readProfile());
  return user || stored;
}

/* ───────────── Fenêtre : créer un compte / se connecter / code ───────────── */

const inputStyle = { width: '100%', padding: '12px 14px', border: '1px solid var(--line)', background: '#fff', font: '1rem var(--font)', color: 'var(--text)', outline: 'none', borderRadius: 'var(--radius)', boxSizing: 'border-box' };

function Field({ label, required, children }) {
  return (
    <label style={{ display: 'block', marginBottom: 14 }}>
      <span style={{ display: 'block', fontSize: '.76rem', letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--text-soft)', marginBottom: 6 }}>{label}{required ? ' *' : ''}</span>
      {children}
    </label>
  );
}

function AccountModal({ t, lang, modal, setModal, onLoggedIn }) {
  const navigate = useNavigate();
  const gate = modal.context === 'gate';
  const [tab, setTab] = useState(modal.tab);
  const [step, setStep] = useState(modal.step); // form | code | done
  const [c, setC] = useState({ name: '', email: '', phone: '', country: '', ...(modal.prefill || {}) });
  const [email, setEmail] = useState(modal.email || modal.prefill?.email || readProfile()?.email || '');
  const [code, setCode] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const first = useRef(null);

  const close = useCallback(() => {
    if (busy) return;
    setModal(null);
    if (gate && modal.reject) {
      const e = new Error('cancelled');
      e.cancelled = true;
      modal.reject(e);
    }
  }, [busy, gate, modal, setModal]);

  useEffect(() => { first.current?.focus(); }, [step, tab]);
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [close]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const run = async (fn) => {
    setBusy(true); setError(''); setInfo('');
    try { await fn(); } catch (err) { setError(errText(err, t)); } finally { setBusy(false); }
  };

  const submitRegister = (e) => {
    e.preventDefault();
    const contact = { name: c.name.trim(), email: c.email.trim().toLowerCase(), phone: c.phone.trim(), country: c.country.trim() };
    if (contact.name.length < 2 || !EMAIL_RE.test(contact.email)) return setError(t('required'));
    if (!consent) return setError(t('needConsent'));
    return run(async () => {
      const res = await registerUser(contact, lang);
      saveProfile(contact);
      if (gate) {
        // La demande part tout de suite ; le code (s'il a été envoyé) sera demandé ensuite.
        modal.resolve({ contact, codeSent: Boolean(res.codeSent) });
        setModal(null);
        return;
      }
      setEmail(contact.email);
      if (res.codeSent) setStep('code');
      else { setInfo(`${t('created')} ${t('mailOff')}`); setStep('done'); }
    });
  };

  const submitEmail = (e) => {
    e.preventDefault();
    const addr = email.trim().toLowerCase();
    if (!EMAIL_RE.test(addr)) return setError(t('badEmail'));
    return run(async () => {
      try {
        await requestCode(addr, lang);
      } catch (err) {
        if (err.status === 503) { setInfo(t('mailOff')); setStep('done'); return; }
        throw err;
      }
      setEmail(addr);
      setStep('code');
    });
  };

  const submitCode = (e) => {
    e.preventDefault();
    const digits = code.replace(/\D/g, '');
    if (digits.length !== 6) return setError(t('badCode'));
    return run(async () => {
      const res = await verifyCode(email, digits);
      saveProfile(res.user);
      await onLoggedIn();
      if (gate) {
        modal.resolve({ contact: { name: res.user.name, email: res.user.email, phone: res.user.phone, country: res.user.country }, codeSent: false });
        setModal(null);
        return;
      }
      setModal(null);
      navigate('/mon-espace');
    });
  };

  const resend = () => run(async () => { await requestCode(email, lang); setInfo(t('resent')); });

  const title = step === 'code'
    ? (modal.context === 'after' ? t('sentOk') : t('codeTitle'))
    : gate ? t('titleGate') : tab === 'register' ? t('tabRegister') : t('tabLogin');

  const tabBtn = (id) => (
    <button type="button" role="tab" aria-selected={tab === id} onClick={() => { setTab(id); setError(''); setInfo(''); }}
      style={{ flex: 1, padding: '11px 8px', border: 0, borderBottom: `2px solid ${tab === id ? 'var(--terra)' : 'transparent'}`, background: 'none', cursor: 'pointer', font: '600 .74rem var(--font)', letterSpacing: '.1em', textTransform: 'uppercase', color: tab === id ? 'var(--ink)' : 'var(--text-soft)' }}>
      {t(id === 'register' ? 'tabRegister' : 'tabLogin')}
    </button>
  );

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="acc-title" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
      style={{ position: 'fixed', inset: 0, zIndex: 100000, background: 'rgba(5,8,16,.72)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'max(12px, env(safe-area-inset-top)) 12px max(12px, env(safe-area-inset-bottom))', overflowY: 'auto' }}>
      <div style={{ position: 'relative', width: 'min(460px, 100%)', background: 'var(--ivory)', borderTop: '3px solid var(--terra)', borderRadius: 'var(--radius)', padding: 'clamp(22px, 5vw, 32px) clamp(18px, 5vw, 30px)', boxShadow: '0 30px 80px rgba(0,0,0,.4)', maxHeight: 'calc(100dvh - 24px)', overflowY: 'auto', fontFamily: 'var(--font)', color: 'var(--text)', boxSizing: 'border-box' }}>
        <button type="button" onClick={close} aria-label={t('close')} disabled={busy}
          style={{ position: 'absolute', top: 10, right: 10, width: 38, height: 38, border: 0, background: 'none', cursor: 'pointer', color: 'var(--text-soft)', fontSize: '1.5rem', lineHeight: 1 }}>×</button>
        <h2 id="acc-title" style={{ fontFamily: 'var(--font)', fontSize: 'clamp(1.35rem, 4.5vw, 1.6rem)', fontWeight: 400, color: 'var(--ink)', margin: '0 30px 14px 0', lineHeight: 1.2 }}>{title}</h2>

        {step === 'form' && (
          <div role="tablist" style={{ display: 'flex', borderBottom: '1px solid var(--line)', marginBottom: 18 }}>
            {tabBtn('register')}
            {tabBtn('login')}
          </div>
        )}

        {step === 'form' && tab === 'register' && (
          <form onSubmit={submitRegister} noValidate>
            <p style={{ fontSize: '.93rem', color: 'var(--text-soft)', lineHeight: 1.6, margin: '0 0 18px' }}>{t('introRegister')}</p>
            <Field label={t('name')} required><input ref={first} style={inputStyle} value={c.name} autoComplete="name" onChange={(e) => setC({ ...c, name: e.target.value })} /></Field>
            <Field label={t('email')} required><input style={inputStyle} type="email" inputMode="email" value={c.email} autoComplete="email" onChange={(e) => setC({ ...c, email: e.target.value })} /></Field>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', columnGap: 12 }}>
              <Field label={t('phone')}><input style={inputStyle} type="tel" inputMode="tel" value={c.phone} autoComplete="tel" onChange={(e) => setC({ ...c, phone: e.target.value })} /></Field>
              <Field label={t('country')}><input style={inputStyle} value={c.country} autoComplete="country-name" onChange={(e) => setC({ ...c, country: e.target.value })} /></Field>
            </div>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '.86rem', color: 'var(--text-soft)', lineHeight: 1.55, margin: '2px 0 16px', cursor: 'pointer' }}>
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 4, accentColor: 'var(--terra)', flex: 'none' }} />
              <span>{t('consent')}</span>
            </label>
            <Msg error={error} info={info} />
            <Actions busy={busy} t={t} label={gate ? t('submitGate') : t('submitRegister')} onCancel={close} />
          </form>
        )}

        {step === 'form' && tab === 'login' && (
          <form onSubmit={submitEmail} noValidate>
            <p style={{ fontSize: '.93rem', color: 'var(--text-soft)', lineHeight: 1.6, margin: '0 0 18px' }}>{t('introLogin')}</p>
            <Field label={t('email')} required><input ref={first} style={inputStyle} type="email" inputMode="email" value={email} autoComplete="email" onChange={(e) => setEmail(e.target.value)} /></Field>
            <Msg error={error} info={info} />
            <Actions busy={busy} t={t} label={t('sendCode')} onCancel={close} />
          </form>
        )}

        {step === 'code' && (
          <form onSubmit={submitCode} noValidate>
            {modal.context === 'after' && <p style={{ fontSize: '.93rem', lineHeight: 1.6, margin: '0 0 12px', color: 'var(--text)' }}>{modal.ref ? `${t('ref')} ${modal.ref}. ` : ''}{t('sentNext')}</p>}
            <p style={{ fontSize: '.93rem', color: 'var(--text-soft)', lineHeight: 1.6, margin: '0 0 16px', overflowWrap: 'anywhere' }}>{t('codeIntro')} <strong style={{ color: 'var(--ink)' }}>{email}</strong></p>
            <Field label={t('code')}>
              <input ref={first} style={{ ...inputStyle, fontSize: '1.6rem', letterSpacing: '.45em', textAlign: 'center', padding: '12px 8px' }} value={code} inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]*"
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} />
            </Field>
            <p style={{ fontSize: '.8rem', color: 'var(--text-soft)', lineHeight: 1.5, margin: '-4px 0 14px' }}>{t('codeHint')}</p>
            <Msg error={error} info={info} />
            <Actions busy={busy} t={t} label={gate ? t('verifyGate') : t('verify')} cancelLabel={modal.context === 'after' ? t('later') : t('cancel')} onCancel={close} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px', marginTop: 14 }}>
              <button type="button" disabled={busy} onClick={resend} style={linkBtn}>{t('resend')}</button>
              {modal.context !== 'after' && <button type="button" disabled={busy} onClick={() => { setStep('form'); setTab('login'); setCode(''); setError(''); setInfo(''); }} style={linkBtn}>{t('otherEmail')}</button>}
            </div>
          </form>
        )}

        {step === 'done' && (
          <div>
            <Msg info={info} />
            <button type="button" className="btn" onClick={close} style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}>{t('close')}</button>
          </div>
        )}
      </div>
    </div>
  );
}

const linkBtn = { padding: 0, border: 0, background: 'none', cursor: 'pointer', font: '.86rem var(--font)', color: 'var(--terra)', textDecoration: 'underline', textUnderlineOffset: 3 };

function Msg({ error, info }) {
  if (error) return <p role="alert" style={{ color: '#b3452f', fontSize: '.85rem', lineHeight: 1.5, margin: '0 0 14px' }}>{error}</p>;
  if (info) return <p role="status" style={{ color: 'var(--ink)', background: 'var(--sand)', padding: '10px 12px', fontSize: '.88rem', lineHeight: 1.5, margin: '0 0 14px' }}>{info}</p>;
  return null;
}

function Actions({ busy, t, label, cancelLabel, onCancel }) {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <button type="submit" className="btn" disabled={busy} style={{ flex: '1 1 200px', justifyContent: 'center', cursor: busy ? 'wait' : 'pointer', opacity: busy ? 0.7 : 1 }}>
        {busy ? t('sending') : label}
      </button>
      <button type="button" className="btn btn--ghost" disabled={busy} onClick={onCancel} style={{ flex: '0 1 auto', justifyContent: 'center' }}>
        {cancelLabel || t('cancel')}
      </button>
    </div>
  );
}

/* ───────────── Icône de compte (menu) ───────────── */

const initials = (name = '') => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase() || '?';

export function AccountIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
    </svg>
  );
}

export function AccountButton({ className = '', onNavigate }) {
  const { user, openAccount } = useAccount();
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = tOf(lang);
  const label = user ? ['Mon espace', 'My account', 'Mi espacio', 'Mein Bereich', '我的空间'][Math.max(0, L.indexOf(lang))] : `${t('tabLogin')} / ${t('tabRegister')}`;
  return (
    <button type="button" className={`nav__account${user ? ' is-in' : ''} ${className}`} aria-label={label} title={label}
      onClick={() => { onNavigate?.(); if (user) navigate('/mon-espace'); else openAccount(); }}>
      {user ? <span className="nav__initials">{initials(user.name)}</span> : <AccountIcon />}
    </button>
  );
}
