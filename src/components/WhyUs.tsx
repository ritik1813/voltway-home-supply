import type { ReactNode } from 'react';

const ico = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const PROMISES: { title: string; text: string; icon: ReactNode }[] = [
  { title: 'Best market rates', text: 'Line-by-line trade pricing, locked before dispatch.', icon: <svg {...ico}><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7.5" cy="7.5" r="1.5" /></svg> },
  { title: '100% genuine material', text: 'ISI-marked, with brand warranty and a proper GST invoice.', icon: <svg {...ico}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg> },
  { title: 'On-time site delivery', text: 'Dispatched to your work stages, so labour never waits.', icon: <svg {...ico}><rect x="2" y="7" width="12" height="10" rx="1" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="6.5" cy="18" r="1.8" /><circle cx="17.5" cy="18" r="1.8" /></svg> },
];

const FACTS = [
  { value: '24 h', label: 'Quote turnaround', text: 'Send a BOQ or a handwritten list, get an itemised quote.' },
  { value: '3-in-1', label: 'One account', text: 'Electrical, plumbing and home automation together.' },
  { value: 'Pan India', label: 'Delivery', text: 'Based in Gurugram, delivering to sites across India.' },
];

export function WhyUs() {
  return (
    <section className="why2" id="why">
      <div className="wrap why2-grid">
        <div className="why2-copy">
          <h2>Why site owners and builders buy from us</h2>
          <p className="why2-sub">Genuine material, on your schedule, at trade rates.</p>
          {PROMISES.map((p) => (
            <div className="why2-row" key={p.title}>
              <span className="why2-icon">{p.icon}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="why2-facts">
          {FACTS.map((f) => (
            <div className="why2-fact" key={f.label}>
              <div className="why2-fact-value">
                {f.value}
                <span>.</span>
              </div>
              <div className="why2-fact-label">{f.label}</div>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
