import React, { useRef, useState, useEffect } from 'react';
import { useLang } from '../hooks/useLang';
import { useContent } from '../services/ContentProvider';
import PageHero from '../components/PageHero';

function useInView(t=.1){const r=useRef(null);const[v,sv]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){sv(true);o.disconnect();}},{threshold:t});if(r.current)o.observe(r.current);return()=>o.disconnect();},[t]);return[r,v];}

// Les vidéos s'envoient depuis l'administration (rubrique « Vidéos ») : fichiers hébergés sur Cloudinary,
// lus directement sur le site. Les liens des réseaux sociaux se règlent dans « Textes et coordonnées ».

const CLD_VIDEO = /^https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\//;
const cld = (url, tr, ext) => url.replace('/video/upload/', `/video/upload/${tr}/`).replace(/\.[a-z0-9]+(\?.*)?$/i, ext);
// Version allégée préparée par Cloudinary à l'envoi (même réglage que le serveur), puis l'original en secours.
const sourcesOf = (v) => (CLD_VIDEO.test(v.video) ? [cld(v.video, 'c_limit,w_1920,q_auto', '.mp4'), v.video] : [v.video]);
const posterOf = (v) => v.thumbnail || (CLD_VIDEO.test(v.video) ? cld(v.video, 'so_1,w_960,c_limit,q_auto', '.jpg') : v.fallback || '');

const SOCIAL = [
  { key:'youtube',   label:'YouTube',   bg:'#FF0000' },
  { key:'tiktok',    label:'TikTok',    bg:'#000' },
  { key:'instagram', label:'Instagram', bg:'#E1306C' },
  { key:'facebook',  label:'Facebook',  bg:'#1877F2' },
  { key:'linkedin',  label:'LinkedIn',  bg:'#0A66C2' },
  { key:'threads',   label:'Threads',   bg:'#101010' },
];

const PlayIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="white" aria-hidden="true">
    <path d="M8 5v14l11-7z"/>
  </svg>
);

/** Lecteur plein écran : la vidéo se lit sur le site, sans quitter la page. */
function Player({ list, index, onClose, onMove, lang }) {
  const video = list[index];
  const ref = useRef(null);
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && list.length > 1) onMove(1);
      if (e.key === 'ArrowLeft' && list.length > 1) onMove(-1);
    };
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [list.length, onClose, onMove]);
  useEffect(() => { ref.current?.load(); const p = ref.current?.play(); if (p && p.catch) p.catch(() => {}); }, [index]);
  if (!video) return null;
  const info = video[lang] || video.fr || {};
  const arrow = (side) => ({ position:'absolute', top:'50%', [side]:12, transform:'translateY(-50%)', width:46, height:46, borderRadius:'50%', border:'1px solid rgba(201,168,76,.45)', background:'rgba(5,8,16,.6)', color:'var(--gold)', fontSize:'1.4rem', cursor:'pointer', zIndex:2 });
  return (
    <div role="dialog" aria-modal="true" aria-label={info.title} onClick={onClose}
      style={{ position:'fixed', inset:0, zIndex:99999, background:'rgba(5,8,16,.94)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'56px 16px 24px' }}>
      <button onClick={onClose} aria-label="Fermer" style={{ position:'absolute', top:14, right:18, background:'none', border:'none', color:'var(--gold)', fontSize:'2rem', cursor:'pointer', lineHeight:1 }}>&times;</button>
      {list.length > 1 && <button aria-label="Précédente" onClick={(e)=>{ e.stopPropagation(); onMove(-1); }} style={arrow('left')}>&#8249;</button>}
      {list.length > 1 && <button aria-label="Suivante" onClick={(e)=>{ e.stopPropagation(); onMove(1); }} style={arrow('right')}>&#8250;</button>}
      <div onClick={(e)=>e.stopPropagation()} style={{ width:'min(1100px, 100%)' }}>
        <video key={video.id} ref={ref} controls autoPlay playsInline preload="metadata" poster={posterOf(video)}
          style={{ width:'100%', maxHeight:'72vh', background:'#000', display:'block', boxShadow:'0 20px 60px rgba(0,0,0,.6)' }}>
          {sourcesOf(video).map((src) => <source key={src} src={src} type="video/mp4" />)}
        </video>
        <div style={{ marginTop:16, color:'var(--cream)' }}>
          <h3 style={{ fontFamily:'var(--f-display)', fontSize:'1rem', letterSpacing:'.05em', marginBottom:8 }}>{info.title}</h3>
          {info.desc && <p style={{ fontSize:'.86rem', lineHeight:1.75, color:'rgba(240,235,225,.78)', maxHeight:'14vh', overflowY:'auto' }}>{info.desc}</p>}
        </div>
      </div>
    </div>
  );
}

export default function Videos() {
  const { VIDEOS, SITE } = useContent();
  const { lang } = useLang();
  const [gridRef, gridVis] = useInView();
  const [open, setOpen] = useState(-1);
  // Seules les vidéos envoyées comme fichier sont affichées.
  const list = (VIDEOS || []).filter((v) => v && typeof v.video === 'string' && v.video);
  const socials = SOCIAL.map((x) => ({ ...x, href: SITE?.social?.[x.key] })).filter((x) => typeof x.href === 'string' && /^https:\/\//.test(x.href));
  const move = (d) => setOpen((i) => (i + d + list.length) % list.length);
  const tl = (fr,en,es,de,zh='') => ({fr,en,es,de,zh}[lang]||fr);

  return (
    <main className="page-white">
      <PageHero
        bgImg="/Images/yaye-dia/villa-f5-facade3.jpg"
        fallbackImg="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85"
        label={tl('Nos Réalisations', 'Our Achievements', 'Nuestras Realizaciones', 'Unsere Realisierungen','我们的成就')}
        title={tl('Nos Vidéos', 'Our Videos', 'Nuestros Videos', 'Unsere Videos','我们的视频')}
        sub={tl('Visitez la Résidence Moderne en vidéo', 'Visit Modern Residence in video', 'Visite la Residencia Moderna en video', 'Besuchen Sie die Moderne Residenz im Video','通过视频参观现代住宅')}
        breadcrumbs={[{ label: tl('Vidéos', 'Videos', 'Videos', 'Videos','视频') }]}
      />

      {/* INTRO */}
      <section style={{ background:'var(--gray-50)', padding:'48px 0 32px', borderBottom:'1px solid var(--gray-200)' }}>
        <div className="container" style={{ textAlign:'center' }}>
          <div className="sec-label" style={{ display:'inline-flex' }}>{tl('Contenu vidéo', 'Video content', 'Contenido en video', 'Videoinhalt','视频内容')}</div>
          <h2 className="sec-title-light" style={{ marginTop:6 }}>
            {tl('Plongez dans la Résidence Moderne', 'Dive into Modern Residence', 'Sumérgete en la Residencia Moderna', 'Tauchen Sie ein in die Moderne Residenz','沉浸式体验现代住宅')}
          </h2>
          <div className="divider-gold-c"/>
          <p style={{ color:'var(--text-mid)', maxWidth:600, margin:'0 auto', fontSize:'.88rem', lineHeight:1.8 }}>
            {tl("Nos vidéos vous permettent de visiter virtuellement la Résidence Moderne, de découvrir chaque villa, les commodités et l'environnement exceptionnel de la cité.", "Our videos allow you to virtually visit Modern Residence, discover each villa, the amenities and the exceptional environment of the city.", "Nuestros videos le permiten visitar virtualmente la Residencia Moderna, descubrir cada villa, las comodidades y el entorno excepcional de la ciudad.", "Unsere Videos ermöglichen es Ihnen, die Moderne Residenz virtuell zu besuchen, jede Villa, die Annehmlichkeiten und das außergewöhnliche Stadtumfeld zu entdecken.",'我们的视频让您虚拟参观现代住宅，探索每栋别墅并跟踪施工进展。')}
          </p>
        </div>
      </section>

      {/* VIDEO GRID */}
      <section className="section" ref={gridRef}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(min(100%,320px), 1fr))', gap:24 }}>
            {list.map((video, idx) => {
              const info = video[lang] || video.fr || {};
              return (
                <div
                  key={video.id}
                  className={`fade-up${gridVis?' visible':''}`}
                  style={{ transitionDelay:`${(idx%4)*0.1}s`, background:'var(--white)', border:'1px solid var(--gray-200)', overflow:'hidden', transition:'var(--trans)', boxShadow:'var(--shadow-sm)' }}
                  onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.boxShadow='var(--shadow-lg)'; e.currentTarget.style.borderColor='var(--gold)'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='var(--shadow-sm)'; e.currentTarget.style.borderColor='var(--gray-200)'; }}
                >
                  {/* MINIATURE : un clic ouvre le lecteur */}
                  <button type="button" onClick={()=>setOpen(idx)} aria-label={`${tl('Lire','Play','Reproducir','Abspielen','播放')} : ${info.title || ''}`}
                    style={{ display:'block', width:'100%', border:'none', padding:0, cursor:'pointer', position:'relative', overflow:'hidden', aspectRatio:'16/9', background:'var(--navy)' }}>
                    {posterOf(video) && (
                      <img src={posterOf(video)} alt="" loading="lazy" onError={e=>{ e.currentTarget.style.visibility='hidden'; }}
                        style={{ width:'100%', height:'100%', objectFit:'cover', display:'block', transition:'transform .6s var(--ease)' }}
                        onMouseEnter={e=>e.currentTarget.style.transform='scale(1.06)'}
                        onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'} />
                    )}
                    <div style={{ position:'absolute', inset:0, background:'rgba(5,8,16,.35)' }}/>
                    <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:64, height:64, borderRadius:'50%', background:'rgba(201,168,76,.92)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 20px rgba(0,0,0,.4)' }}>
                      <PlayIcon/>
                    </div>
                    {video.duration && (
                      <div style={{ position:'absolute', bottom:10, right:10, background:'rgba(5,8,16,.85)', color:'var(--cream)', fontFamily:'var(--f-display)', fontSize:'.62rem', letterSpacing:'.06em', padding:'3px 8px' }}>
                        {video.duration}
                      </div>
                    )}
                  </button>

                  {/* TEXTE */}
                  <div style={{ padding:'20px 22px' }}>
                    <div style={{ width:'100%', height:2, background:'linear-gradient(90deg,var(--gold),transparent)', marginBottom:14 }}/>
                    <h3 style={{ fontFamily:'var(--f-display)', fontSize:'.88rem', color:'var(--text-dark)', letterSpacing:'.05em', marginBottom:10, lineHeight:1.4 }}>
                      {info.title}
                    </h3>
                    {info.desc && (
                      <p style={{ fontSize:'.82rem', color:'var(--text-mid)', lineHeight:1.75, marginBottom:16 }}>
                        {info.desc}
                      </p>
                    )}
                    <button type="button" onClick={()=>setOpen(idx)}
                      style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'9px 18px', background:'var(--navy)', color:'var(--cream)', border:'1px solid var(--gold)', fontFamily:'var(--f-display)', fontSize:'.65rem', letterSpacing:'.1em', textTransform:'uppercase', cursor:'pointer', transition:'var(--trans-f)' }}
                      onMouseEnter={e=>{ e.currentTarget.style.background='var(--gold)'; e.currentTarget.style.color='var(--navy)'; }}
                      onMouseLeave={e=>{ e.currentTarget.style.background='var(--navy)'; e.currentTarget.style.color='var(--cream)'; }}
                    >
                      <PlayIcon size={14}/>
                      {tl('Regarder la vidéo', 'Watch the video', 'Ver el video', 'Video ansehen','观看视频')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {list.length === 0 && (
            <p style={{ textAlign:'center', color:'var(--text-mid)', fontSize:'.9rem', padding:'24px 0' }}>
              {tl('Nos nouvelles vidéos arrivent très bientôt.', 'Our new videos are coming very soon.', 'Nuestros nuevos videos llegarán muy pronto.', 'Unsere neuen Videos folgen in Kürze.', '我们的新视频即将上线。')}
            </p>
          )}
        </div>
      </section>

      {/* SOCIAL CTA — liens réglés dans l'administration (Textes et coordonnées › Coordonnées › Réseaux sociaux) */}
      {socials.length > 0 && (
      <section style={{ background:'var(--navy)', padding:'64px 0' }}>
        <div className="container" style={{ textAlign:'center' }}>
          <div className="sec-label" style={{ display:'inline-flex' }}>{tl('Suivez-nous', 'Follow us', 'Síganos', 'Folgen Sie uns','关注我们')}</div>
          <h2 className="sec-title-dark" style={{ marginTop:6 }}>
            {tl('Retrouvez-Nous sur les Réseaux', 'Find Us on Social Media', 'Encuéntrenos en las Redes', 'Finden Sie uns in den sozialen Medien','在社交媒体上找到我们')}
          </h2>
          <div className="divider-gold-c"/>
          <p style={{ color:'rgba(200,195,186,.55)', maxWidth:500, margin:'0 auto 32px', fontSize:'.88rem', lineHeight:1.8 }}>
            {tl("Suivez nos pages pour ne manquer aucune actualité, vidéo exclusive et mise à jour de la Résidence Moderne.", "Follow our pages to never miss any news, exclusive video or update from Modern Residence.", "Siga nuestras páginas para no perderse ninguna noticia, video exclusivo o actualización de la Residencia Moderna.", "Folgen Sie unseren Seiten, um keine Neuigkeiten, exklusiven Videos oder Updates der Modernen Residenz zu verpassen.",'关注我们的页面，不错过任何现代住宅的新闻、独家视频和更新。')}
          </p>
          <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
            {socials.map(s => (
              <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer"
                style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'11px 22px', background:s.bg, color:'#fff', fontFamily:'var(--f-display)', fontSize:'.68rem', letterSpacing:'.1em', textDecoration:'none', transition:'var(--trans-f)' }}
                onMouseEnter={e=>{ e.currentTarget.style.opacity='.85'; e.currentTarget.style.transform='translateY(-2px)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.opacity='1'; e.currentTarget.style.transform='translateY(0)'; }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>
      )}
      {open >= 0 && list[open] && <Player list={list} index={open} onClose={()=>setOpen(-1)} onMove={move} lang={lang} />}
    </main>
  );
}
