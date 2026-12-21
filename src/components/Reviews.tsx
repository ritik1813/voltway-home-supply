import { useEffect, useRef, useState } from 'react';
import { StarIcon } from './icons';

// Real customer reviews (confirmed by the owner on 2026-12-21).
// `avatar` is optional; reviewers without a photo get an initials badge.
const REVIEWS: { name: string; role: string; stars: number; avatar?: string; text: string }[] = [
  {
    name: 'Rohit Sharma',
    role: '3BHK Owner · Sector 57, Gurgaon',
    stars: 5,
    avatar: '/avatars/rohit.jpg',
    text: 'Poore renovation ka material ek hi delivery mein aa gaya — wiring, switches, bathroom fittings, sab kuch. Bill aur warranty card saath mein. Market se jo quotes liye the, unse rate clearly kam tha.',
  },
  {
    name: 'Suresh Yadav',
    role: 'Contractor · Sohna Road',
    stars: 5,
    text: 'साइट पर माल बोले हुए दिन पर ही पहुँचा, हर फेज़ में। मेरी लेबर कभी मटेरियल के इंतज़ार में खाली नहीं बैठी। चलती साइट के लिए यही सबसे बड़ी बात है।',
  },
  {
    name: 'Priya & Ankit Mehra',
    role: 'New Flat Owners · DLF Phase 5',
    stars: 5,
    avatar: '/avatars/priya_ankit.jpg',
    text: 'We had no idea what a new flat needs. They built our list room by room — wiring, switches, bathroom fittings, even smart locks — and the quality of every item has been excellent.',
  },
  {
    name: 'Imran Khan',
    role: 'MEP Contractor · New Gurugram',
    stars: 5,
    text: 'Teen project ek hi account pe chal rahe hain. WhatsApp pe order karta hoon, agle din material site pe. Ek billing, same quality, follow-up ka koi jhanjhat nahi.',
  },
  {
    name: 'Neha Kapoor',
    role: 'Interior Designer · Golf Course Road',
    stars: 5,
    avatar: '/avatars/neha.jpg',
    text: 'Client projects mein finish board se exactly match hona chahiye. Jo fittings aur lighting main specify karti hoon wahi aati hai, time pe — bina pooche koi substitution nahi.',
  },
  {
    name: 'Vikram Singh',
    role: 'Builder · Sector 82',
    stars: 5,
    text: 'Tower project ke liye phase-wise supply. Dispatch se pehle rate lock, delivery construction schedule ke hisaab se, aur har lot mein quality same. Professional setup hai.',
  },
];

const HIGHLIGHTS = ['Reliable site delivery', 'Quality assured materials', 'Best market rates'];

function Stars({ count }: { count: number }) {
  return (
    <span className="stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} size={15} half={i + 0.5 === count} />
      ))}
    </span>
  );
}

export function Reviews() {
  // On phones the cards become a swipe slider (CSS, 720 px and below): one card in the
  // middle with part of the previous and next showing. This tracks which card is centred
  // for the dots and the fade on the side cards; desktop ignores it.
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    setReady(true);
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(track.children).forEach((el, i) => {
        const card = el as HTMLElement;
        const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      setActive(best);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => { track.removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
  };

  return (
    <section className="reviews-section" id="reviews">
      <div className="wrap">
        <div className="section-head center">
          <span className="kicker">Rated by customers</span>
          <h2>Trusted by homeowners, contractors &amp; builders.</h2>
          {/* On phones the rating and the three highlights sit side by side in one card. */}
          <div className="rating-row">
            <div className="rating-summary">
              <span className="rating-num">4.9</span>
              <span className="rating-detail">
                <Stars count={5} />
                <span className="rating-sub">Average rating from 500+ customers</span>
              </span>
            </div>
            <div className="rating-highlights">
              {HIGHLIGHTS.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`review-grid${ready ? ' is-slider' : ''}`}
          ref={trackRef}
          role="region"
          aria-label="Customer reviews"
          tabIndex={0}
        >
          {REVIEWS.map((review, i) => (
            <div className={`review-card${i === active ? ' is-active' : ''}`} key={review.name}>
              <Stars count={review.stars} />
              <p className="review-text">“{review.text}”</p>
              <div className="review-who">
                {review.avatar ? (
                  <img className="avatar" src={review.avatar} alt={review.name} width="42" height="42" loading="lazy" />
                ) : (
                  <span className="avatar avatar-initials" aria-hidden="true">
                    {review.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2)}
                  </span>
                )}
                <span>
                  <strong>{review.name}</strong>
                  <em>{review.role}</em>
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="review-dots">
          {REVIEWS.map((review, i) => (
            <button
              type="button"
              key={review.name}
              className={i === active ? 'is-active' : ''}
              aria-label={`Show review ${i + 1} of ${REVIEWS.length}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
