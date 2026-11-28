import React, { useEffect, useRef, useState } from 'react';
import { useLang } from '../../hooks/useLang';
import { useContent } from '../../services/ContentProvider';
import { makeTl, pick } from '../../utils/i18n';

// Vidéo pilotée par le défilement (page d'accueil uniquement) :
// elle avance quand on descend, recule quand on remonte et s'arrête dès que le défilement s'arrête.
const VIDEO_SRC = '/videos/villa-scroll.mp4';
const POSTER = '/Images/accueil/villa-scroll-poster.jpg';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const ease = (p) => 1 - Math.pow(1 - clamp(p), 3);
const seg = (p, a, b) => clamp((p - a) / (b - a));

const prefersReducedMotion = () => (
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
);

export default function ScrollVideo() {
  const { lang } = useLang();
  const tl = makeTl(lang);
  const { TAGLINE } = useContent() || {};
  const tagline = pick(TAGLINE, lang) || '';

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const hintRef = useRef(null);
  const barRef = useRef(null);

  const [reduced] = useState(prefersReducedMotion);
  const [near, setNear] = useState(false);

  // Chargement de la vidéo seulement quand le visiteur approche de la section.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') { setNear(true); return undefined; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); }
    }, { rootMargin: '150% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !near) return undefined;
    const section = sectionRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!section || !video) return undefined;

    // Muet obligatoire pour que les navigateurs mobiles acceptent de préparer la vidéo.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let duration = 0;
    let target = 0;
    let current = 0;
    let raf = 0;
    let frameRaf = 0;
    let alive = true;

    const drawBackdrop = () => {
      if (!ctx || video.readyState < 2) return;
      try { ctx.drawImage(video, 0, 0, canvas.width, canvas.height); } catch (e) { /* image pas encore prête */ }
    };

    // Positionne la vidéo au plus près de la cible, sans empiler les recherches.
    const step = () => {
      raf = 0;
      if (!alive || !duration) return;
      const diff = target - current;
      current = Math.abs(diff) < 0.004 ? target : current + diff * 0.22;
      if (!video.seeking && Math.abs(video.currentTime - current) > 0.001) {
        try { video.currentTime = current; } catch (e) { /* métadonnées non prêtes */ }
      }
      if (current !== target) raf = requestAnimationFrame(step);
    };

    const layout = () => {
      frameRaf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const span = Math.max(1, rect.height - vh);
      const p = clamp(-rect.top / span);
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      if (duration) {
        target = p * Math.max(0, duration - 0.05);
        if (!raf) raf = requestAnimationFrame(step);
      }

      const wide = window.innerWidth >= 900;
      const frame = frameRef.current;
      if (frame) {
        const enter = ease(seg(p, 0, 0.3));
        const leave = ease(seg(p, 0.82, 1));
        if (wide) {
          const rx = lerp(24, 0, enter) + leave * -6;
          const ry = lerp(-26, -8, enter) + seg(p, 0.3, 0.82) * 14 + leave * 6;
          const s = lerp(0.8, 1, enter) + leave * 0.06;
          const z = lerp(-180, 0, enter);
          frame.style.transform = `translate3d(0, ${lerp(60, 0, enter).toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(3)})`;
        } else {
          const s = lerp(1.14, 1, enter) + leave * 0.05;
          frame.style.transform = `scale(${s.toFixed(3)}) rotateX(${lerp(8, 0, enter).toFixed(2)}deg)`;
        }
      }
      const text = textRef.current;
      if (text) {
        const tin = ease(seg(p, 0.06, 0.24));
        const tout = seg(p, 0.86, 0.98);
        text.style.opacity = (tin * (1 - tout)).toFixed(3);
        text.style.transform = `translate3d(0, ${lerp(36, 0, tin).toFixed(1)}px, 0)`;
      }
      if (hintRef.current) hintRef.current.style.opacity = (1 - seg(p, 0.02, 0.1)).toFixed(3);
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const schedule = () => { if (!frameRaf) frameRaf = requestAnimationFrame(layout); };

    const onMeta = () => {
      duration = video.duration || 0;
      // Sur iPhone, une lecture muette suivie d'une pause débloque l'affichage des images.
      const playing = video.play();
      if (playing && typeof playing.then === 'function') {
        playing.then(() => { video.pause(); schedule(); }).catch(() => schedule());
      } else { video.pause(); schedule(); }
    };
    const onSeeked = () => drawBackdrop();

    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('loadeddata', onSeeked);
    if (video.readyState >= 1) onMeta();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();

    return () => {
      alive = false;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('loadeddata', onSeeked);
      if (raf) cancelAnimationFrame(raf);
      if (frameRaf) cancelAnimationFrame(frameRaf);
    };
  }, [reduced, near]);

  const label = tl('Visite en vidéo', 'Video tour', 'Visita en vídeo', 'Video-Rundgang', '视频参观');

  if (reduced) {
    return (
      <section className="svid svid--static" aria-label={label}>
        <div className="svid__static">
          <video src={VIDEO_SRC} poster={POSTER} muted playsInline controls preload="none" />
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="svid" aria-label={label}>
      <div ref={stageRef} className="svid__stage">
        <div className="svid__backdrop" style={{ backgroundImage: `url(${POSTER})` }}>
          <canvas ref={canvasRef} width="72" height="128" aria-hidden="true" />
        </div>
        <div className="svid__shade" />
        <div className="svid__layout">
          <div ref={textRef} className="svid__text">
            <div className="eyebrow">Groupe Ndoye Africa Holding</div>
            <h2 className="display svid__title">{tagline}</h2>
          </div>
          <div className="svid__scene">
            <div ref={frameRef} className="svid__frame">
              <video
                ref={videoRef}
                src={near ? VIDEO_SRC : undefined}
                poster={POSTER}
                muted
                playsInline
                preload={near ? 'auto' : 'none'}
                disablePictureInPicture
                aria-hidden="true"
                tabIndex={-1}
              />
              <div className="svid__glare" />
            </div>
          </div>
        </div>
        <div ref={hintRef} className="svid__hint" aria-hidden="true">
          <span>{tl('Faites défiler', 'Scroll', 'Desplácese', 'Scrollen', '向下滚动')}</span>
          <i />
        </div>
        <div className="svid__bar" aria-hidden="true"><span ref={barRef} /></div>
      </div>
    </section>
  );
}
