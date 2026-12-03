import React, { useState, useRef, useEffect } from 'react';
import { useLang } from '../hooks/useLang';
function useW(){const[w,sw]=React.useState(window.innerWidth);React.useEffect(()=>{const h=()=>sw(window.innerWidth);window.addEventListener('resize',h);return()=>window.removeEventListener('resize',h);},[]);return w;}
import { useContent } from '../services/ContentProvider';
import { useProfile, useRequest } from '../components/RequestGate';
import PageHero from '../components/PageHero';

function useInView(t=.12){const r=useRef(null);const[v,sv]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){sv(true);o.disconnect();}},{threshold:t});if(r.current)o.observe(r.current);return()=>o.disconnect();},[t]);return[r,v];}

// Icônes des avantages (les textes sont dans siteData : COLLAB_BENEFITS).
const BENEFIT_ICONS = [
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg>,
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>,
];


export default function Collaboration() {
  const { COLLAB_BENEFITS, COLLAB_TYPES, EXPERTISE_LIST } = useContent();
  const { lang } = useLang();
  const _w = useW();
  const isMob = _w < 768;
  const isTab = _w < 1024;
  const [benRef, benVis] = useInView();
  const [form, setForm] = useState({ nom:'', org:'', pays:'', email:'', tel:'', type:'', expertise:'', desc:'' });
  const [sent, setSent] = useState(false);
  const tl = (fr,en,es,de,zh='') => ({fr,en,es,de,zh}[lang]||fr);

  // Envoi vers l'administration (rubrique « Demandes ») ; inscription express à la première demande.
  const sendRequest = useRequest();
  const profile = useProfile();
  const [sendState, setSendState] = useState('');
  useEffect(() => { if (profile) setForm((f) => ({ ...f, nom: f.nom || profile.name, email: f.email || profile.email, tel: f.tel || profile.phone, pays: f.pays || profile.country })); }, [profile]);
  const submit = async () => {
    if (!form.nom) return;
    setSendState('sending');
    try {
      await sendRequest({ type:'collaboration', subject: form.type, message: form.desc, fields:[{ label:'Organisation', value: form.org }, { label:'Type de collaboration', value: form.type }, { label:'Domaine d’expertise', value: form.expertise }], contact:{ name: form.nom, email: form.email, phone: form.tel, country: form.pays } });
      setSendState('');
      setSent(true);
      setTimeout(() => setSent(false), 6000);
    } catch (err) {
      setSendState(err && err.cancelled ? '' : 'error');
    }
  };

  return (
    <main className="page-white">
      <PageHero
        bgImg="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=85"
        label={tl('Travaillons ensemble', "Let's work together", 'Trabajemos juntos', 'Arbeiten wir zusammen','让我们一起合作')}
        title="Collaboration"
        sub={tl("Construisons ensemble l'Afrique de demain", "Let's build tomorrow's Africa together", "Construyamos juntos el África del mañana", "Lassen Sie uns gemeinsam das Afrika von morgen aufbauen",'让我们共同建设明日非洲。')}
        breadcrumbs={[{ label:'Collaboration' }]}
      />

      {/* BENEFITS */}
      <section className="section" ref={benRef}>
        <div className="container">
          <div style={{textAlign:'center',marginBottom:52}}>
            <div className="sec-label" style={{display:'inline-flex'}}>{tl('Pourquoi collaborer', 'Why collaborate', 'Por qué colaborar', 'Warum zusammenarbeiten','为什么合作')}</div>
            <h2 className="sec-title-light" style={{marginTop:6}}>{tl("Rejoignez l'Écosystème GNAH", "Join the GNAH Ecosystem", "Únase al Ecosistema GNAH", "Treten Sie dem GNAH-Ökosystem bei",'加入GNAH生态系统')}</h2>
            <div className="divider-gold-c"/>
          </div>
          <div className="grid-3">
            {COLLAB_BENEFITS.map((b,i)=>(
              <div key={i} className={`card-white fade-up${benVis?' visible':''} delay-${(i%3)+1}`}>
                <div style={{color:'var(--gold)',marginBottom:16}}>{BENEFIT_ICONS[i % BENEFIT_ICONS.length]}</div>
                <h3 style={{fontFamily:'var(--f-display)',fontSize:'.88rem',color:'var(--text-dark)',letterSpacing:'.06em',marginBottom:10}}>{(b[lang]||b.fr).t}</h3>
                <p style={{fontSize:'.83rem',color:'var(--text-mid)',lineHeight:1.85}}>{(b[lang]||b.fr).d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section style={{background:'var(--gray-50)',padding:'72px 0'}}>
        <div className="container">
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,300px),1fr))',gap:64,alignItems:'start'}}>
            <div>
              <div className="sec-label">{tl('Proposez', 'Propose', 'Proponga', 'Vorschlagen','提交建议')}</div>
              <h2 className="sec-title-light" style={{marginTop:6}}>{tl('Entrons en Contact', "Let's Connect", 'Entremos en Contacto', 'Lassen Sie uns in Kontakt treten','让我们取得联系')}</h2>
              <div className="divider-gold"/>
              <p style={{color:'var(--text-mid)',lineHeight:1.9,marginBottom:28,fontSize:'.88rem'}}>
                {tl("Vous avez une expertise complémentaire ? Soumettez votre proposition et notre équipe vous recontactera sous 48h.", "You have complementary expertise? Submit your proposal and our team will get back to you within 48 hours.", "¿Tiene una expertise complementaria? Envíe su propuesta y nuestro equipo le contactará en 48 horas.", "Sie haben komplementäre Expertise? Senden Sie Ihren Vorschlag und unser Team meldet sich innerhalb von 48 Stunden.",'您有互补的专业知识吗？提交您的建议，我们的团队将与您联系。')}
              </p>
              <div style={{background:'var(--white)',border:'1px solid var(--gray-200)',borderLeft:'3px solid var(--gold)',padding:'20px 22px',marginBottom:20}}>
                <div style={{fontFamily:'var(--f-display)',fontSize:'.68rem',color:'var(--gold)',letterSpacing:'.12em',textTransform:'uppercase',marginBottom:12}}>
                  {tl('Types de Collaboration', 'Collaboration Types', 'Tipos de Colaboración', 'Kooperationsarten','合作类型')}
                </div>
                {(COLLAB_TYPES[lang]||COLLAB_TYPES.fr).map((t,i)=>(
                  <div key={i} style={{display:'flex',gap:8,fontSize:'.8rem',color:'var(--text-mid)',padding:'5px 0',borderBottom:'1px solid var(--gray-200)'}}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5" style={{marginTop:2,flexShrink:0}}><polyline points="20,6 9,17 4,12"/></svg> {t}
                  </div>
                ))}
              </div>
            </div>

            <div style={{background:'var(--white)',padding:'clamp(22px,5vw,40px)',border:'1px solid var(--gray-200)',boxShadow:'var(--shadow-md)'}}>
              <div style={{fontFamily:'var(--f-display)',fontSize:'.78rem',color:'var(--gold)',letterSpacing:'.16em',marginBottom:26,textTransform:'uppercase'}}>
                {tl('FORMULAIRE DE COLLABORATION', 'COLLABORATION FORM', 'FORMULARIO DE COLABORACIÓN', 'KOOPERATIONSFORMULAR','合作申请表')}
              </div>
              {sent&&<div style={{background:'rgba(52,211,153,.08)',border:'1px solid rgba(52,211,153,.3)',color:'#34d399',padding:'10px 14px',marginBottom:16,fontSize:'.8rem',fontFamily:'var(--f-display)'}}>
                {tl('✓ Demande envoyée ! Nous vous répondrons très vite par e-mail.', '✓ Request sent! We will reply to you by e-mail very soon.', '✓ ¡Solicitud enviada! Le responderemos muy pronto por correo.', '✓ Anfrage gesendet! Wir antworten Ihnen in Kürze per E-Mail.', '✓ 申请已发送！我们将尽快通过电子邮件回复您。')}
              </div>}
              <div className="form-grid" style={{gap:14}}>
                {[
                  {k:'nom', lf:'Nom Complet *',le:'Full Name *',ls:'Nombre Completo *',ld:'Vollständiger Name *'},
                  {k:'org', lf:'Organisation',  le:'Organisation',ls:'Organización',    ld:'Organisation'},
                  {k:'pays',lf:'Pays *',         le:'Country *',  ls:'País *',           ld:'Land *'},
                  {k:'email',lf:'Email *',       le:'Email *',    ls:'Email *',          ld:'E-Mail *',t:'email'},
                  {k:'tel',  lf:'Téléphone *',   le:'Phone *',    ls:'Teléfono *',       ld:'Telefon *',t:'tel'},
                ].map(f=>(
                  <div key={f.k} className="form-group">
                    <label className="form-label form-label-light">{{fr:f.lf,en:f.le,es:f.ls,de:f.ld}[lang]||f.lf}</label>
                    <input className="form-input form-input-light" type={f.t||'text'} value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))}/>
                  </div>
                ))}
                <div className="form-group form-full">
                  <label className="form-label form-label-light">{tl('Type de Collaboration *', 'Collaboration Type *', 'Tipo de Colaboración *', 'Kooperationsart *','合作类型 *')}</label>
                  <select className="form-select form-select-light" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}>
                    <option value="">{tl('Sélectionner...', 'Select...', 'Seleccionar...', 'Auswählen...','请选择...')}</option>
                    {(COLLAB_TYPES[lang]||COLLAB_TYPES.fr).map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group form-full">
                  <label className="form-label form-label-light">{tl("Domaine d'Expertise *", 'Area of Expertise *', 'Área de Expertise *', 'Fachgebiet *',"专业领域 *")}</label>
                  <select className="form-select form-select-light" value={form.expertise} onChange={e=>setForm(p=>({...p,expertise:e.target.value}))}>
                    <option value="">{tl('Sélectionner...', 'Select...', 'Seleccionar...', 'Auswählen...','请选择...')}</option>
                    {(EXPERTISE_LIST[lang]||EXPERTISE_LIST.fr).map(e=><option key={e}>{e}</option>)}
                  </select>
                </div>
                <div className="form-group form-full">
                  <label className="form-label form-label-light">{tl('Description de votre proposition *', 'Description of your proposal *', 'Descripción de su propuesta *', 'Beschreibung Ihres Vorschlags *','您的提案描述 *')}</label>
                  <textarea className="form-textarea form-textarea-light" style={{minHeight:130}} placeholder={tl('Décrivez votre proposition en détail...', 'Describe your proposal in detail...', 'Describa su propuesta en detalle...', 'Beschreiben Sie Ihren Vorschlag im Detail...','详细描述您的提案...')} value={form.desc} onChange={e=>setForm(p=>({...p,desc:e.target.value}))}/>
                </div>
              </div>
              {sendState === 'error' && <p role="alert" style={{ color:'#b3452f', fontSize:'.85rem', margin:'14px 0 0' }}>{tl('Envoi impossible pour le moment. Réessayez dans un instant ou écrivez-nous sur WhatsApp.', 'Sending failed. Please try again or write to us on WhatsApp.', 'No se pudo enviar. Inténtelo de nuevo o escríbanos por WhatsApp.', 'Senden fehlgeschlagen. Bitte erneut versuchen oder per WhatsApp schreiben.', '发送失败，请重试或通过 WhatsApp 联系我们。')}</p>}
              <button onClick={submit} disabled={sendState === 'sending'} className="btn" style={{marginTop:20,width:'100%',justifyContent:'center'}}>
                {sendState === 'sending' ? tl('Envoi…', 'Sending…', 'Enviando…', 'Senden…', '发送中…') : tl('Soumettre ma proposition', 'Submit my proposal', 'Enviar mi propuesta', 'Vorschlag einreichen','提交我的提案')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
