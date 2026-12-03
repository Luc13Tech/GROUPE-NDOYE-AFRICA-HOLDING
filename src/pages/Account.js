import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { AccountIcon, useAccount } from '../components/RequestGate';
import { useLang } from '../hooks/useLang';
import { updateMe } from '../services/visitors';
import { makeTl } from '../utils/i18n';

/** « Mon espace » : informations du client et suivi de ses demandes. */
const TYPES = {
  contact: ['Message', 'Message', 'Mensaje', 'Nachricht', '留言'],
  services: ['Demande de service', 'Service request', 'Solicitud de servicio', 'Serviceanfrage', '服务申请'],
  projets: ['Projet immobilier', 'Real estate project', 'Proyecto inmobiliario', 'Immobilienprojekt', '房地产项目'],
  collaboration: ['Collaboration', 'Collaboration', 'Colaboración', 'Zusammenarbeit', '合作'],
  investisseurs: ['Investissement', 'Investment', 'Inversión', 'Investition', '投资'],
};
const STATUS = {
  nouveau: { label: ['Reçue', 'Received', 'Recibida', 'Eingegangen', '已收到'], bg: '#fbe4da', fg: '#98543A' },
  en_cours: { label: ['En cours de traitement', 'In progress', 'En curso', 'In Bearbeitung', '处理中'], bg: '#fbf0d8', fg: '#8a5a10' },
  traite: { label: ['Traitée', 'Completed', 'Tratada', 'Erledigt', '已处理'], bg: '#e1f0e6', fg: '#2f5d46' },
};
const L = ['fr', 'en', 'es', 'de', 'zh'];
const LOCALES = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES', de: 'de-DE', zh: 'zh-CN' };

const card = { background: '#fff', border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: 'clamp(20px, 4vw, 30px)', boxSizing: 'border-box', minWidth: 0 };
const kicker = { fontSize: '.72rem', letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 8px', fontWeight: 600 };
const h2 = { fontFamily: 'var(--font)', fontWeight: 400, fontSize: 'clamp(1.3rem, 3vw, 1.65rem)', color: 'var(--ink)', margin: '0 0 18px', lineHeight: 1.2 };
const input = { width: '100%', padding: '11px 13px', border: '1px solid var(--line)', background: 'var(--ivory)', font: '1rem var(--font)', color: 'var(--text)', borderRadius: 'var(--radius)', boxSizing: 'border-box' };

export default function Account() {
  const { lang } = useLang();
  const tl = makeTl(lang);
  const pickL = (arr) => arr[Math.max(0, L.indexOf(lang))] || arr[0];
  const { loading, user, requests, openAccount, logout, refresh } = useAccount();
  const fmt = (d) => { try { return new Date(d).toLocaleDateString(LOCALES[lang] || 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return ''; } };

  const [form, setForm] = useState(null);
  const [state, setState] = useState(''); // '', saving, saved, error
  const [error, setError] = useState('');
  useEffect(() => { if (user) setForm({ name: user.name || '', phone: user.phone || '', country: user.country || '' }); }, [user]);
  useEffect(() => { refresh(); }, [refresh]); // statuts à jour à chaque ouverture de la page

  const save = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) { setState('error'); setError(tl('Indiquez votre nom.', 'Please enter your name.', 'Indique su nombre.', 'Bitte Namen angeben.', '请填写姓名。')); return; }
    setState('saving'); setError('');
    try {
      await updateMe({ name: form.name.trim(), phone: form.phone.trim(), country: form.country.trim(), lang });
      await refresh();
      setState('saved');
      setTimeout(() => setState(''), 3000);
    } catch (err) {
      setState('error');
      setError(err?.details?.map((d) => d.message).join(' ') || err.message);
    }
  };

  const hero = (
    <PageHero
      bgImg="/Images/yaye-dia/cite-vue-aerienne.jpg"
      label={tl('Espace client', 'Client area', 'Espacio de cliente', 'Kundenbereich', '客户空间')}
      title={user ? `${tl('Bonjour', 'Hello', 'Hola', 'Hallo', '您好')}, ${user.name.split(' ')[0]}` : tl('Mon espace', 'My account', 'Mi espacio', 'Mein Bereich', '我的空间')}
      sub={tl('Suivez vos demandes et gérez vos informations', 'Follow your requests and manage your details', 'Siga sus solicitudes y gestione sus datos', 'Verfolgen Sie Ihre Anfragen und verwalten Sie Ihre Daten', '跟踪您的申请并管理您的信息')}
      breadcrumbs={[{ label: tl('Mon espace', 'My account', 'Mi espacio', 'Mein Bereich', '我的空间') }]}
    />
  );

  if (loading) {
    return (<>{hero}<section className="section"><div className="container"><p style={{ color: 'var(--text-soft)' }}>{tl('Chargement…', 'Loading…', 'Cargando…', 'Laden…', '加载中…')}</p></div></section></>);
  }

  if (!user) {
    return (
      <>
        {hero}
        <section className="section">
          <div className="container" style={{ maxWidth: 640 }}>
            <div style={{ ...card, textAlign: 'center' }}>
              <div style={{ width: 64, height: 64, margin: '0 auto 16px', borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--sand)', color: 'var(--ink)' }}><AccountIcon size={30} /></div>
              <h2 style={{ ...h2, marginBottom: 10 }}>{tl('Accédez à votre espace client', 'Access your client area', 'Acceda a su espacio de cliente', 'Zugang zu Ihrem Kundenbereich', '进入您的客户空间')}</h2>
              <p style={{ color: 'var(--text-soft)', lineHeight: 1.7, margin: '0 0 22px' }}>
                {tl(
                  'Créez votre compte ou connectez-vous avec le code reçu par e-mail pour suivre vos demandes.',
                  'Create your account or sign in with the code received by e-mail to follow your requests.',
                  'Cree su cuenta o inicie sesión con el código recibido por correo para seguir sus solicitudes.',
                  'Erstellen Sie Ihr Konto oder melden Sie sich mit dem per E-Mail erhaltenen Code an.',
                  '创建账户或使用邮件验证码登录，以跟踪您的申请。'
                )}
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button type="button" className="btn" onClick={() => openAccount('login')}>{tl('Se connecter', 'Sign in', 'Iniciar sesión', 'Anmelden', '登录')}</button>
                <button type="button" className="btn btn--ghost" onClick={() => openAccount('register')}>{tl('Créer un compte', 'Create an account', 'Crear una cuenta', 'Konto erstellen', '创建账户')}</button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {hero}
      <section className="section">
        <div className="container account-grid">
          <div style={card}>
            <p style={kicker}>{tl('Suivi', 'Tracking', 'Seguimiento', 'Verlauf', '跟踪')}</p>
            <h2 style={h2}>{tl('Mes demandes', 'My requests', 'Mis solicitudes', 'Meine Anfragen', '我的申请')} ({requests.length})</h2>
            {requests.length ? (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {requests.map((r) => {
                  const st = STATUS[r.status] || STATUS.nouveau;
                  return (
                    <li key={r.ref} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px 14px', padding: '14px 0', borderTop: '1px solid var(--line)' }}>
                      <div style={{ minWidth: 0, flex: '1 1 220px' }}>
                        <strong style={{ display: 'block', color: 'var(--ink)', fontWeight: 600 }}>{pickL(TYPES[r.type] || [r.type])}</strong>
                        {r.subject && <span style={{ display: 'block', color: 'var(--text)', overflowWrap: 'anywhere' }}>{r.subject}</span>}
                        <small style={{ display: 'block', color: 'var(--text-soft)', marginTop: 3 }}>
                          {tl('Réf.', 'Ref.', 'Ref.', 'Ref.', '编号')} {r.ref} · {fmt(r.createdAt)}
                          {r.repliedAt ? ` · ${tl('réponse envoyée le', 'replied on', 'respondida el', 'beantwortet am', '回复于')} ${fmt(r.repliedAt)}` : ''}
                        </small>
                      </div>
                      <span style={{ flex: 'none', fontSize: '.78rem', fontWeight: 600, padding: '4px 11px', borderRadius: 99, background: st.bg, color: st.fg, whiteSpace: 'nowrap' }}>{pickL(st.label)}</span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p style={{ color: 'var(--text-soft)', lineHeight: 1.7, margin: 0 }}>
                {tl('Vous n’avez pas encore envoyé de demande.', 'You have not sent any request yet.', 'Aún no ha enviado ninguna solicitud.', 'Sie haben noch keine Anfrage gesendet.', '您尚未发送任何申请。')}
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
              <Link to="/contact" className="btn btn--sm">{tl('Nouvelle demande', 'New request', 'Nueva solicitud', 'Neue Anfrage', '新申请')}</Link>
              <Link to="/services" className="btn btn--sm btn--ghost">{tl('Nos services', 'Our services', 'Nuestros servicios', 'Unsere Leistungen', '我们的服务')}</Link>
            </div>
          </div>

          <div style={card}>
            <p style={kicker}>{tl('Profil', 'Profile', 'Perfil', 'Profil', '个人资料')}</p>
            <h2 style={h2}>{tl('Mes informations', 'My details', 'Mis datos', 'Meine Angaben', '我的信息')}</h2>
            {form && (
              <form onSubmit={save} noValidate>
                <label style={{ display: 'block', marginBottom: 12 }}>
                  <span style={lab}>{tl('Nom complet', 'Full name', 'Nombre completo', 'Vollständiger Name', '姓名')}</span>
                  <input style={input} value={form.name} autoComplete="name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label style={{ display: 'block', marginBottom: 12 }}>
                  <span style={lab}>{tl('Adresse e-mail', 'E-mail address', 'Correo electrónico', 'E-Mail-Adresse', '电子邮箱')}</span>
                  <input style={{ ...input, color: 'var(--text-soft)' }} value={user.email} readOnly aria-readonly="true" />
                </label>
                <label style={{ display: 'block', marginBottom: 12 }}>
                  <span style={lab}>{tl('Téléphone (WhatsApp)', 'Phone (WhatsApp)', 'Teléfono (WhatsApp)', 'Telefon (WhatsApp)', '电话（WhatsApp）')}</span>
                  <input style={input} type="tel" inputMode="tel" value={form.phone} autoComplete="tel" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </label>
                <label style={{ display: 'block', marginBottom: 16 }}>
                  <span style={lab}>{tl('Pays', 'Country', 'País', 'Land', '国家')}</span>
                  <input style={input} value={form.country} autoComplete="country-name" onChange={(e) => setForm({ ...form, country: e.target.value })} />
                </label>
                {state === 'error' && <p role="alert" style={{ color: '#b3452f', fontSize: '.85rem', margin: '0 0 12px' }}>{error}</p>}
                {state === 'saved' && <p role="status" style={{ color: '#2f5d46', fontSize: '.88rem', margin: '0 0 12px' }}>{tl('Informations enregistrées.', 'Details saved.', 'Datos guardados.', 'Angaben gespeichert.', '信息已保存。')}</p>}
                <button type="submit" className="btn" disabled={state === 'saving'} style={{ width: '100%', justifyContent: 'center' }}>
                  {state === 'saving' ? tl('Enregistrement…', 'Saving…', 'Guardando…', 'Speichern…', '保存中…') : tl('Enregistrer', 'Save', 'Guardar', 'Speichern', '保存')}
                </button>
              </form>
            )}
            <p style={{ fontSize: '.82rem', color: 'var(--text-soft)', lineHeight: 1.6, margin: '18px 0 0' }}>
              {tl('Client depuis le', 'Client since', 'Cliente desde el', 'Kunde seit', '注册于')} {fmt(user.since)}
            </p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={logout} style={{ marginTop: 14 }}>
              {tl('Se déconnecter', 'Sign out', 'Cerrar sesión', 'Abmelden', '退出登录')}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

const lab = { display: 'block', fontSize: '.74rem', letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--text-soft)', marginBottom: 6 };
