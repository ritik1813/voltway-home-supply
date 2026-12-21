import { useEffect, useRef, type ReactNode } from 'react';
import { WhatsAppIcon } from './icons';
import { WHATSAPP_URL } from './quoteOptions';
import { useWaForm } from './waContext';

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const BUILDING_TYPES: { value: string; label: string; icon: ReactNode }[] = [
  { value: 'Home / villa', label: 'Home or villa', icon: <svg {...iconProps}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg> },
  { value: 'Office / fit-out', label: 'Office', icon: <svg {...iconProps}><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" /></svg> },
  { value: 'Factory / warehouse', label: 'Factory or warehouse', icon: <svg {...iconProps}><path d="M3 21V10l6 4V10l6 4V6h6v15z" /></svg> },
  { value: 'Building / builder floor', label: 'Builder or contractor', icon: <svg {...iconProps}><path d="M4 21h16" /><path d="M6 21V9l6-5 6 5v12" /><path d="M10 21v-5h4v5" /></svg> },
];

export function Hero({ onPickType }: { onPickType: (projectType: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const openWa = useWaForm();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Skip the video entirely for users who prefer reduced motion, have data saver on,
    // or are on a slow connection: the poster image stays as the hero background.
    // Phones get the poster image only: the video's first frame would otherwise become the
    // Largest Contentful Paint and arrive seconds after the rest of the hero.
    const smallScreen = window.matchMedia('(max-width: 900px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const slow = connection?.saveData || /(^|-)2g$|^3g$/.test(connection?.effectiveType ?? '');
    if (smallScreen || reducedMotion || slow) return;
    // Load the video only after the page has painted so it never competes with the first render.
    const start = () => {
      video.src = '/hero-supply.mp4';
      video.play().catch(() => {});
    };
    if (document.readyState === 'complete') {
      const id = window.setTimeout(start, 300);
      return () => window.clearTimeout(id);
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  return (
    <section className="hero hero--video" id="top">
      <img
        className="hero-poster"
        src="/hero-poster.jpg"
        srcSet="/hero-poster-640.jpg 640w, /hero-poster-1024.jpg 1024w, /hero-poster.jpg 1280w"
        sizes="100vw"
        width="1280"
        height="720"
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <video
        ref={videoRef}
        className="hero-video"
        preload="none"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="hero-video-overlay"></div>
      <div className="hero-inner hero-inner--video">
        <div className="hero-copy hero2">
          <h1>
            Electrical, plumbing and smart home material.{' '}
            <span className="hero2-accent">One supplier.</span>
          </h1>
          <p className="hero2-sub">One list. Every brand. One delivery. One bill.</p>

          <p className="hero2-ask" id="hero-ask">What are you building?</p>
          <div className="hero2-types" role="group" aria-labelledby="hero-ask">
            {BUILDING_TYPES.map((t) => (
              <a
                key={t.value}
                href="#quote"
                className="hero2-type"
                data-track="HERO"
                onClick={() => onPickType(t.value)}
              >
                <span className="hero2-type-icon">{t.icon}</span>
                {t.label}
              </a>
            ))}
          </div>

          <div className="hero2-actions">
            <a href="#quote" className="btn hero2-boq">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                <path d="M14 3v5h5M12 18v-6M9 14l3-3 3 3" />
              </svg>
              Send your BOQ
            </a>
            <a
              href={WHATSAPP_URL}
              className="btn hero2-wa"
              data-wa-form
              onClick={(e) => {
                e.preventDefault();
                openWa({ place: 'HERO' });
              }}
            >
              <WhatsAppIcon size={20} />
              Chat on WhatsApp
            </a>
          </div>
          <p className="hero2-note">Brand-wise quote in 24 hours · Orders from ₹50,000</p>
        </div>
      </div>
    </section>
  );
}
