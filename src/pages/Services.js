import React, { useState, useRef, useEffect } from 'react';
import { useLang } from '../hooks/useLang';
import { useContent } from '../services/ContentProvider';
import { useProfile, useRequest } from '../components/RequestGate';
import PageHero from '../components/PageHero';

function useInView(t=.15){const r=useRef(null);const[v,sv]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){sv(true);o.disconnect();}},{threshold:t});if(r.current)o.observe(r.current);return()=>o.disconnect();},[t]);return[r,v];}

const ArrowR = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>;

const SVC_ICONS = {
  building:<><path d="M6 22V4a2 2 0 012-2h8a2 2 0 012 2v18z"/><path d="M6 12H4a2 2 0 00-2 2v6a2 2 0 002 2h2"/><path d="M18 9h2a2 2 0 012 2v9a2 2 0 01-2 2h-2"/></>,
  layers:<><polygon points="12,2 2,7 12,12 22,7"/><polyline points="2,17 12,22 22,17"/><polyline points="2,12 12,17 22,12"/></>,
  chart:<><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
  road:<><path d="M3 12h18"/><path d="M3 6l3 6-3 6"/><path d="M21 6l-3 6 3 6"/></>,
  leaf:<path d="M17 8C8 10 5.9 16.17 3.82 20.37M2 21s0-3 3-7c3.5-4.5 8-6.2 12-7C20 6 22 4 22 4c0 7-3 12-12 14"/>,
  zap:<polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/>,
};



export default function Services() {
  const { SERVICES, SITE, PROCESS_STEPS } = useContent();
  const { lang } = useLang();
  const [gridRef, gridVis] = useInView();
  const [procRef, procVis] = useInView();
  const [form, setForm] = useState({ nom:'', entreprise:'', email:'', tel:'', service:'', budget:'', desc:'' });
  const [sent, setSent] = useState(false);

  const tl = (fr,en,es,de,zh='') => ({fr,en,es,de,zh}[lang]||fr);
  const svc = s => s[lang] || s.fr;
  const wm = typeof SITE.waMsg==='object' ? (SITE.waMsg[lang]||SITE.waMsg.fr) : SITE.waMsg;

  // Envoi vers l'administration (rubrique « Demandes ») ; inscription express à la première demande.
  const sendRequest = useRequest();
  const profile = useProfile();
  const [sendState, setSendState] = useState('');
  useEffect(() => { if (profile) setForm((f) => ({ ...f, nom: f.nom || profile.name, email: f.email || profile.email, tel: f.tel || profile.phone })); }, [profile]);
  const submit = async () => {
    if (!form.nom || !form.service) return;
    setSendState('sending');
    try {
      await sendRequest({ type:'services', subject: form.service, message: form.desc, fields:[{ label:'Entreprise', value: form.entreprise }, { label:'Service', value: form.service }, { label:'Budget', value: form.budget }], contact:{ name: form.nom, email: form.email, phone: form.tel } });
      setSendState('');
      setSent(true);
      setTimeout(() => setSent(false), 6000);
    } catch (err) {
      setSendState(err && err.cancelled ? '' : 'error');
    }
  };

  const steps = PROCESS_STEPS[lang] || PROCESS_STEPS.fr;

  return (
    <main className="page-white">
      <PageHero
        bgImg="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85"
        label={tl('Notre expertise', 'Our expertise', 'Nuestra experiencia', 'Unsere Expertise','我们的专业知识')}
        title={tl('Nos Services', 'Our Services', 'Nuestros Servicios', 'Unsere Leistungen','我们的服务')}
        sub={tl('Solutions complètes pour vos projets en Afrique', 'Complete solutions for your projects in Africa', 'Soluciones completas para sus proyectos en África', 'Vollständige Lösungen für Ihre Projekte in Afrika','为您在非洲的项目提供全方位解决方案')}
        breadcrumbs={[{ label: tl('Services', 'Services', 'Servicios', 'Leistungen','服务') }]}
      />

      {/* SERVICES GRID */}
      <section className="section" ref={gridRef}>
        <div className="container">
          <div className="grid-3">
            {SERVICES.map((s,i) => (
              <div key={i} className={`card-white fade-up${gridVis?' visible':''} delay-${i+1}`}>
                <div style={{width:54,height:54,border:'1px solid rgba(201,168,76,.3)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--gold)',marginBottom:20}}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{SVC_ICONS[s.icon]}</svg>
                </div>
                <div style={{width:'100%',height:2,background:'linear-gradient(90deg,var(--gold),transparent)',marginBottom:16}}/>
                <h3 style={{fontFamily:'var(--f-display)',fontSize:'.9rem',color:'var(--text-dark)',letterSpacing:'.06em',marginBottom:12}}>{svc(s).title}</h3>
                <p style={{fontSize:'.84rem',color:'var(--text-mid)',lineHeight:1.85,marginBottom:20,flex:1}}>{svc(s).desc}</p>
                <button
                  onClick={()=>window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`${tl('Bonjour', 'Hello', 'Hola', 'Hallo','您好')}, ${tl('je suis intéressé(e) par le service','I am interested in the service','estoy interesado/a en el servicio','ich interessiere mich für die Leistung','我对该服务感兴趣')}: ${svc(s).title}`)}`, '_blank')}
                  style={{display:'flex',alignItems:'center',gap:6,background:'none',border:'none',color:'var(--gold)',fontFamily:'var(--f-display)',fontSize:'.62rem',letterSpacing:'.12em',textTransform:'uppercase',cursor:'pointer',padding:0,transition:'gap .2s'}}
                  onMouseEnter={e=>e.currentTarget.style.gap='10px'}
                  onMouseLeave={e=>e.currentTarget.style.gap='6px'}
                >
                  {tl('En savoir plus', 'Learn more', 'Saber más', 'Mehr erfahren','了解更多')} <ArrowR/>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" style={{background:'var(--gray-50)'}} ref={procRef}>
        <div className="container">
          <div style={{textAlign:'center',marginBottom:52}}>
            <div className="sec-label" style={{display:'inline-flex'}}>{tl('Méthodologie', 'Methodology', 'Metodología', 'Methodik','方法论')}</div>
            <h2 className="sec-title-light" style={{marginTop:6}}>{tl('Notre Approche', 'Our Approach', 'Nuestro Enfoque', 'Unser Ansatz','我们的方法')}</h2>
            <div className="divider-gold-c"/>
          </div>
          <div className="grid-4">
            {steps.map((p,i)=>(
              <div key={i} className={`fade-up${procVis?' visible':''} delay-${i+1}`} style={{textAlign:'center',padding:'32px 18px',border:'1px solid var(--gray-200)',background:'var(--white)',borderTop:'3px solid var(--gold)',transition:'var(--trans)','&:hover':{boxShadow:'var(--shadow-md)'}}}>
                <div style={{fontFamily:'var(--f-elegant)',fontSize:'2.6rem',color:'rgba(201,168,76,.2)',marginBottom:12,lineHeight:1}}>{p.n}</div>
                <div style={{fontFamily:'var(--f-display)',fontSize:'.85rem',color:'var(--text-dark)',letterSpacing:'.07em',marginBottom:10}}>{p.t}</div>
                <p style={{fontSize:'.8rem',color:'var(--text-mid)',lineHeight:1.7}}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="section">
        <div className="container">
          <div className="split-form" style={{gap:72,alignItems:'start'}}>
            <div>
              <div className="sec-label">{tl('Travaillons ensemble', "Let's work together", 'Trabajemos juntos', 'Arbeiten wir zusammen','让我们一起合作')}</div>
              <h2 className="sec-title-light" style={{marginTop:6}}>{tl('Demande de Service', 'Service Request', 'Solicitud de Servicio', 'Serviceanfrage','服务申请')}</h2>
              <div className="divider-gold"/>
              <p style={{color:'var(--text-mid)',lineHeight:1.9,marginBottom:28,fontSize:'.88rem'}}>
                {tl("Décrivez votre projet. Notre équipe vous répondra sous 24h via WhatsApp.", 'Describe your project. Our team will respond within 24 hours via WhatsApp.', 'Describa su proyecto. Nuestro equipo le responderá en 24 horas por WhatsApp.', 'Beschreiben Sie Ihr Projekt. Unser Team antwortet innerhalb von 24 Stunden per WhatsApp.','描述您的项目，我们的团队将在24小时内通过WhatsApp回复您。')}
              </p>
              {[
                {fr:'Réponse sous 24h',en:'Response within 24h',es:'Respuesta en 24h',de:'Antwort innerhalb 24h'},
                {fr:'Expertise africaine depuis 2015',en:'African expertise since 2015',es:'Experiencia africana desde 2015',de:'Afrikanische Expertise seit 2015'},
                {fr:'6 pays partenaires mondiaux',en:'6 global partner countries',es:'6 países socios mundiales',de:'6 weltweite Partnerländer'},
                {fr:'Réseau dans 11 pays africains',en:'Network in 11 African countries',es:'Red en 11 países africanos',de:'Netzwerk in 11 afrikanischen Ländern'},
              ].map((it,i)=>(
                <div key={i} style={{display:'flex',gap:12,alignItems:'center',padding:'11px 16px',background:'var(--gray-50)',border:'1px solid var(--gray-200)',borderLeft:'3px solid var(--gold)',marginBottom:10}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><polyline points="20,6 9,17 4,12"/></svg>
                  <span style={{fontFamily:'var(--f-display)',fontSize:'.72rem',color:'var(--text-dark)',letterSpacing:'.07em'}}>{it[lang]||it.fr}</span>
                </div>
              ))}
            </div>
            <div style={{background:'var(--navy2)',padding:'clamp(22px,5vw,40px)',border:'var(--border-gold)'}}>
              <div style={{fontFamily:'var(--f-display)',fontSize:'.78rem',color:'var(--gold)',letterSpacing:'.16em',marginBottom:26,textTransform:'uppercase'}}>
                {tl('FORMULAIRE DE DEMANDE', 'SERVICE REQUEST FORM', 'FORMULARIO DE SOLICITUD', 'SERVICEANFRAGE','申请表')}
              </div>
              {sent&&<div style={{background:'rgba(52,211,153,.08)',border:'1px solid rgba(52,211,153,.3)',color:'#34d399',padding:'10px 14px',marginBottom:16,fontSize:'.8rem',fontFamily:'var(--f-display)'}}>
                {tl('✓ Demande envoyée ! Nous vous répondrons très vite par e-mail.', '✓ Request sent! We will reply to you by e-mail very soon.', '✓ ¡Solicitud enviada! Le responderemos muy pronto por correo.', '✓ Anfrage gesendet! Wir antworten Ihnen in Kürze per E-Mail.', '✓ 申请已发送！我们将尽快通过电子邮件回复您。')}
              </div>}
              <div className="form-grid" style={{gap:14}}>
                {[
                  {k:'nom',lf:'Nom Complet *',le:'Full Name *',ls:'Nombre Completo *',ld:'Vollständiger Name *'},
                  {k:'entreprise',lf:'Entreprise',le:'Company',ls:'Empresa',ld:'Unternehmen'},
                  {k:'email',lf:'Email *',le:'Email *',ls:'Email *',ld:'E-Mail *',t:'email'},
                  {k:'tel',lf:'Téléphone *',le:'Phone *',ls:'Teléfono *',ld:'Telefon *',t:'tel'},
                ].map(f=>(
                  <div key={f.k} className="form-group">
                    <label className="form-label form-label-dark">{({fr:f.lf,en:f.le,es:f.ls,de:f.ld}[lang]||f.lf)}</label>
                    <input className="form-input form-input-dark" type={f.t||'text'} value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))}/>
                  </div>
                ))}
                <div className="form-group form-full">
                  <label className="form-label form-label-dark">{tl('Type de Service *', 'Service Type *', 'Tipo de Servicio *', 'Dienstart *','服务类型 *')}</label>
                  <select className="form-select form-select-dark" value={form.service} onChange={e=>setForm(p=>({...p,service:e.target.value}))}>
                    <option value="">{tl('Sélectionner...', 'Select...', 'Seleccionar...', 'Auswählen...','请选择...')}</option>
                    {SERVICES.map(s=><option key={s.icon} value={(s[lang]||s.fr).title}>{(s[lang]||s.fr).title}</option>)}
                  </select>
                </div>
                <div className="form-group form-full">
                  <label className="form-label form-label-dark">{tl('Budget Estimé', 'Estimated Budget', 'Presupuesto Estimado', 'Geschätztes Budget','预估预算')}</label>
                  <select className="form-select form-select-dark" value={form.budget} onChange={e=>setForm(p=>({...p,budget:e.target.value}))}>
                    <option value="">{tl('Sélectionner...', 'Select...', 'Seleccionar...', 'Auswählen...','请选择...')}</option>
                    {['< $1M','$1M — $10M','$10M — $50M','$50M — $100M','> $100M'].map(b=><option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group form-full">
                  <label className="form-label form-label-dark">{tl('Description du Projet *', 'Project Description *', 'Descripción del Proyecto *', 'Projektbeschreibung *','项目描述 *')}</label>
                  <textarea className="form-textarea form-textarea-dark" placeholder={tl('Décrivez votre projet...', 'Describe your project...', 'Describa su proyecto...', 'Beschreiben Sie Ihr Projekt...','描述您的项目...')} value={form.desc} onChange={e=>setForm(p=>({...p,desc:e.target.value}))}/>
                </div>
              </div>
              {sendState === 'error' && <p role="alert" style={{ color:'#b3452f', fontSize:'.85rem', margin:'14px 0 0' }}>{tl('Envoi impossible pour le moment. Réessayez dans un instant ou écrivez-nous sur WhatsApp.', 'Sending failed. Please try again or write to us on WhatsApp.', 'No se pudo enviar. Inténtelo de nuevo o escríbanos por WhatsApp.', 'Senden fehlgeschlagen. Bitte erneut versuchen oder per WhatsApp schreiben.', '发送失败，请重试或通过 WhatsApp 联系我们。')}</p>}
              <button onClick={submit} disabled={sendState === 'sending'} className="btn" style={{marginTop:20,width:'100%',justifyContent:'center'}}>
                {sendState === 'sending' ? tl('Envoi…', 'Sending…', 'Enviando…', 'Senden…', '发送中…') : tl('Envoyer ma demande', 'Send my request', 'Enviar mi solicitud', 'Anfrage senden','发送我的申请')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
