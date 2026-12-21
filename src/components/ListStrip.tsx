import { WHATSAPP_URL } from './quoteOptions';
import { useWaForm } from './waContext';

// Right under the three category pictures: the "Need something else?" box, then the upload strip.
export function ListStrip() {
  const openWa = useWaForm();
  return (
    <>
      <section className="more-strip" aria-label="Other site items">
        <div className="wrap">
          <div className="more-box">
            <p>
              <strong>Need something else for your site?</strong> Paints and waterproofing, tools, fasteners, hardware,
              safety items. Ask us and we&apos;ll add it to the same order.
            </p>
            <a
              href={WHATSAPP_URL}
              className="btn btn-wa-solid"
              data-wa-form
              onClick={(e) => {
                e.preventDefault();
                openWa({ place: 'MORE', intro: "I need some other site items added to my order." });
              }}
            >
              WhatsApp the list
            </a>
          </div>
        </div>
      </section>

      <section className="upload-strip" aria-labelledby="upload-strip-title">
        <div className="wrap upload-strip-inner">
          <div className="upload-strip-copy">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <path d="M14 3v5h5M12 18v-6M9 14l3-3 3 3" />
            </svg>
            <div>
              <h2 id="upload-strip-title">Upload your drawing, BOQ or a photo of your list</h2>
              <p>We price every line brand by brand and send your quote within 24 hours.</p>
            </div>
          </div>
          <div className="upload-strip-actions" data-track="UPLD">
            <a href="#quote" className="btn btn-navy">Upload your list</a>
            <a
              href={WHATSAPP_URL}
              className="btn btn-wa-solid"
              data-wa-form
              onClick={(e) => {
                e.preventDefault();
                openWa({ place: 'UPLD', intro: "I'd like to send my material list / BOQ for a quote." });
              }}
            >
              Send on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
