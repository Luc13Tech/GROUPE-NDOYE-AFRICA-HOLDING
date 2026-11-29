import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../../hooks/useLang';
import useInView from '../../hooks/useInView';
import { useContent } from '../../services/ContentProvider';
import { makeTl, pick } from '../../utils/i18n';

// Vidéo d'arrière-plan de l'accueil : lecture automatique, muette, en boucle, sans commandes.
const HERO_VIDEO = '/videos/hero-villa.mp4';
const HERO_POSTER = '/Images/accueil/hero-video-poster.jpg';

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function CountUp({ value }) {
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';
  const [ref, , seen] = useInView({ threshold: 0.4 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!seen || target === null) return undefined;
    if (prefersReducedMotion()) {
      setN(target);
      return undefined;
    }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 1800, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);

  if (target === null) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const { STATS, TAGLINE, SUBTITLE } = useContent();
  const tl = makeTl(lang);
  const mediaRef = useRef(null);
  const videoRef = useRef(null);

  // Lecture automatique en boucle. Muet obligatoire pour que les navigateurs (iPhone compris) l'acceptent.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    if (prefersReducedMotion()) {
      video.pause();
      return undefined;
    }
    const start = () => {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };
    // Si le navigateur l'a mise en pause (onglet caché, économie d'énergie), elle repart toute seule.
    const onVisible = () => {
      if (document.visibilityState === 'visible' && video.paused) start();
    };
    start();
    video.addEventListener('canplay', start, { once: true });
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      video.removeEventListener('canplay', start);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  // Parallaxe doux : le fond défile plus lentement que la page.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight);
      if (mediaRef.current) mediaRef.current.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero on-dark" aria-label="Groupe Ndoye Africa Holding">
      <div className="hero__media" ref={mediaRef} aria-hidden="true">
        <video
          ref={videoRef}
          className="hero__video"
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          tabIndex={-1}
        />
      </div>

      <div className="hero__cube" aria-hidden="true">
        <div className="cube3d">
          <b>F3</b>
          <b>F4PP</b>
          <b>F4D</b>
          <b>F5</b>
          <b>Plan</b>
          <b>3D</b>
        </div>
      </div>

      <div className="container hero__inner">
        <div className="eyebrow">African Development Company</div>
        <h1 className="hero__title">{pick(TAGLINE, lang)}</h1>
        <p className="hero__sub">{pick(SUBTITLE, lang)}</p>
        <p className="hero__chapo">
          {tl(
            'Développement de projets, infrastructures, agriculture, énergie et immobilier : de la conception à la livraison.',
            'Project development, infrastructure, agriculture, energy and real estate: from design to delivery.',
            'Desarrollo de proyectos, infraestructuras, agricultura, energía e inmobiliaria: de la concepción a la entrega.',
            'Projektentwicklung, Infrastruktur, Landwirtschaft, Energie und Immobilien: von der Planung bis zur Übergabe.',
            '项目开发、基础设施、农业、能源与房地产：从设计到交付。'
          )}
        </p>
        <div className="hero__actions">
          <Link to="/projets" className="btn btn--float">
            {tl('Découvrir nos projets', 'Discover our projects', 'Descubrir nuestros proyectos', 'Unsere Projekte entdecken', '探索我们的项目')} <span className="arr">→</span>
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            {tl('Prendre contact', 'Get in touch', 'Contáctenos', 'Kontakt aufnehmen', '联系我们')}
          </Link>
        </div>
      </div>

      <div className="container">
        <div className="hero__stats">
          {STATS.map((s, i) => (
            <div className="chip" key={i}>
              <strong><CountUp value={s.val} /></strong>
              <span>{s[lang] || s.fr}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
