import type { ReactNode } from 'react';

const ico = {
  width: 32,
  height: 32,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const SECTORS: { title: string; text: string; icon: ReactNode }[] = [
  { title: 'Offices and fit-outs', text: 'Corporate offices, coworking, AI and tech teams moving in', icon: <svg {...ico}><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></svg> },
  { title: 'Factories and warehouses', text: 'New plants, expansions and plant maintenance', icon: <svg {...ico}><path d="M3 21V10l6 4V10l6 4V6h6v15z" /></svg> },
  { title: 'Builders and contractors', text: 'Builder floors, villas and buildings, delivered stage by stage', icon: <svg {...ico}><path d="M3 21h18M5 21V11l7-6 7 6v10M10 21v-5h4v5" /></svg> },
  { title: 'Hotels, restaurants, clinics', text: 'Premium bath fittings, lighting and automation', icon: <svg {...ico}><path d="M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 2-3 5-3 8h3v10" /></svg> },
  { title: 'Facility management', text: 'Monthly maintenance lists for societies, malls and offices', icon: <svg {...ico}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" /></svg> },
];

// Replaces the old "How we supply" packages section (2026-12-19 redesign).
export function Sectors() {
  return (
    <section className="sectors" id="solutions">
      <div className="wrap">
        <div className="sec2-head">
          <h2>From homes to factories, every kind of site</h2>
          <p>A villa needs smart switches and CP fittings. A factory needs armoured cable and switchgear. We price both from the same network.</p>
        </div>
        <div className="sectors-grid">
          {SECTORS.map((s) => (
            <div className="sector-card" key={s.title}>
              <span className="sector-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <div className="sectors-band" data-track="SECT">
          <p>Schools, showrooms, retail stores or something else? If it&apos;s a site, we can supply it.</p>
          <a href="#quote" className="btn btn-copper">Tell us about your project</a>
        </div>
      </div>
    </section>
  );
}
