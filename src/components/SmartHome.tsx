import { WHATSAPP_URL } from './quoteOptions';
import { useWaForm } from './waContext';

// Photos are 1600 x 1067 (3:2) WebP files in public/smart-home/, supplied by the owner on 2026-12-21.
const ITEMS: { title: string; text: string; img: string; alt: string }[] = [
  { title: 'Smart switches and touch panels', text: 'Glass touch panels, app and voice control, on your existing wiring', img: 'smart-switches-touch-panels', alt: 'Smart touch switch panel for home automation, supplied by JP Pro Supply Gurgaon' },
  { title: 'Smart lighting and scenes', text: 'Dimmable, colour-tunable lights with one-tap scenes', img: 'smart-lighting-scenes', alt: 'Smart ceiling light and colour-changing smart bulbs for home automation scenes' },
  { title: 'Digital and smart showers', text: 'Set temperature and flow, smart mixers and shower panels', img: 'digital-smart-showers', alt: 'Digital smart shower with temperature display for modern bathrooms' },
  { title: 'Smart door locks', text: 'Fingerprint, PIN, card and app unlock', img: 'smart-door-locks', alt: 'Fingerprint smart door lock with keypad for homes and projects' },
  { title: 'Video door phones and cameras', text: 'See who is at the door and watch your site from your phone', img: 'video-door-phones-cameras', alt: 'Video door phone with indoor monitor and doorbell camera' },
  { title: 'Sensors and automation', text: 'Motion, door and leak sensors that switch lights and alert you', img: 'sensors-automation', alt: 'Motion sensor, door sensor and automation hub for smart homes' },
];

export function SmartHome() {
  const openWa = useWaForm();
  return (
    <section className="smart-home" id="smart-home">
      <div className="wrap">
        <div className="sec2-head sec2-head--split">
          <div>
            <h2>Live smarter.</h2>
            <p>Lights, locks and switches that work from your phone. Made for how you live today.</p>
          </div>
          <a
            href={WHATSAPP_URL}
            className="btn btn-copper"
            data-wa-form
            onClick={(e) => {
              e.preventDefault();
              openWa({ place: 'SMART', intro: "I'm planning a smart home and would like a quote." });
            }}
          >
            Plan my smart home
          </a>
        </div>
        <div className="smart-grid">
          {ITEMS.map((item) => (
            <div className="smart-card" key={item.title}>
              <img
                className="smart-card-img"
                src={`/smart-home/${item.img}.webp`}
                alt={item.alt}
                width={1600}
                height={1067}
                loading="lazy"
                decoding="async"
              />
              <div className="smart-card-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
