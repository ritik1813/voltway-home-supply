import { useState, type DragEvent, type FormEvent } from 'react';
import { ORDER_VALUES, PROJECT_TYPES, waUrl } from './quoteOptions';

export interface QuotePrefill {
  projectType?: string;
  categories?: string[];
  timestamp?: number;
}

const MAX_BYTES = 10 * 1024 * 1024;

// Redesigned 2026-12-19: five fields instead of eight; the uploaded list replaces the long text box.
// "Get my quote" still opens WhatsApp with the details typed in (the file is attached in the chat).
export function QuoteForm({ prefill }: { prefill?: QuotePrefill }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0].value);
  const [orderValue, setOrderValue] = useState('');
  const [site, setSite] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState('');
  const [dragging, setDragging] = useState(false);

  // Apply a new prefill (hero buttons, product lists) during render, keyed on its timestamp.
  const [appliedPrefill, setAppliedPrefill] = useState<number | undefined>(undefined);
  if (prefill?.timestamp && prefill.timestamp !== appliedPrefill) {
    setAppliedPrefill(prefill.timestamp);
    if (prefill.projectType) setProjectType(prefill.projectType);
    if (prefill.categories) setCategories(prefill.categories);
  }

  const takeFile = (next: File | undefined) => {
    if (!next) return;
    if (next.size > MAX_BYTES) {
      setFileError('That file is over 10 MB. Send it in the WhatsApp chat instead.');
      return;
    }
    setFileError('');
    setFile(next);
    setPreview(null);
    if (next.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(next);
    }
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    takeFile(e.dataTransfer.files?.[0]);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = waUrl([
      'Hi JP Pro Supply, I would like a quote.',
      '',
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Project: ${projectType}`,
      orderValue && `Approx. order value: ${orderValue}`,
      site.trim() && `Site location: ${site.trim()}`,
      categories.length > 0 && `Materials: ${categories.join(', ')}`,
      file && `I have a file to share (${file.name}); I will attach it here in the chat.`,
      '',
      'Sent from jpprosupply.com',
    ]);
    // Records the submission (project type, value band, categories; never the name or phone).
    const tracked = window.jpTrack
      ? window.jpTrack.wa(url, 'FORM', 'quote_form_submit', {
          role: projectType,
          order_value: orderValue || 'none',
          categories: categories.join('+') || 'none',
          has_file: file !== null,
        })
      : url;
    window.open(tracked, '_blank', 'noopener');
  };

  return (
    <section className="quote2" id="quote">
      <div className="wrap quote2-grid">
        <div className="quote2-info">
          <h2>One supplier for every wire, pipe and fitting on your project.</h2>
          <p className="quote2-sub">Tell us what you&apos;re building. We send a brand-wise quote within 24 hours.</p>
          <ol className="quote2-steps">
            <li><span>1</span>Send your details and list</li>
            <li><span>2</span>Get a brand-wise quote in 24 hours</li>
            <li><span>3</span>Confirm, and we deliver to your site</li>
          </ol>
          <div className="quote2-contact">
            <a className="quote2-contact-row" href="tel:+919310765871">
              <span className="quote2-contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
              </span>
              <span><strong>Call or WhatsApp</strong>+91 93107 65871</span>
            </a>
            <a className="quote2-contact-row" href="mailto:contact@jpprosupply.com">
              <span className="quote2-contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
              </span>
              <span><strong>Email</strong>contact@jpprosupply.com</span>
            </a>
            <div className="quote2-contact-row">
              <span className="quote2-contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
              </span>
              <span><strong>Delivery</strong>Across India, from our base in Gurugram</span>
            </div>
          </div>
          <p className="quote2-fine">GSTIN 06CJAPS4363K1ZX · Orders from ₹50,000</p>
        </div>

        <form className="quote2-form" onSubmit={onSubmit} data-clarity-mask="true">
          {categories.length > 0 && (
            <p className="quote2-prefill">
              Quote for: <strong>{categories.join(', ')}</strong>
              <button type="button" onClick={() => setCategories([])} aria-label="Clear material category">×</button>
            </p>
          )}
          <div className="qf-row">
            <div className="qf-field">
              <label htmlFor="q-name">Your name</label>
              <input id="q-name" type="text" autoComplete="name" placeholder="Your name" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="qf-field">
              <label htmlFor="q-phone">Mobile number</label>
              <input id="q-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" required value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>

          <fieldset className="qf-field">
            <legend>What are you building?</legend>
            <div className="qf-chips">
              {PROJECT_TYPES.map((t) => (
                <label className="qf-chip" key={t.value}>
                  <input type="radio" name="q-type" value={t.value} checked={projectType === t.value} onChange={() => setProjectType(t.value)} />
                  <span>{t.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="qf-row">
            <div className="qf-field">
              <label htmlFor="q-value">Approx. order value</label>
              <select id="q-value" value={orderValue} onChange={(e) => setOrderValue(e.target.value)}>
                <option value="">Choose</option>
                {ORDER_VALUES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
            <div className="qf-field">
              <label htmlFor="q-site">Site location</label>
              <input id="q-site" type="text" placeholder="City and area, e.g. Sector 82, Gurugram" value={site} onChange={(e) => setSite(e.target.value)} />
            </div>
          </div>

          <div className="qf-field">
            <span className="qf-label" id="q-file-label">Your list, BOQ, drawing or a photo (optional)</span>
            {file ? (
              <div className="qf-file">
                {preview ? <img src={preview} alt="" className="qf-file-thumb" /> : <span className="qf-file-thumb qf-file-thumb--doc">DOC</span>}
                <span className="qf-file-meta">
                  <strong>{file.name}</strong>
                  {(file.size / 1024).toFixed(0)} KB · attach it in the WhatsApp chat
                </span>
                <button type="button" className="qf-file-remove" aria-label="Remove file" onClick={() => { setFile(null); setPreview(null); }}>×</button>
              </div>
            ) : (
              <label
                htmlFor="q-file"
                className={`qf-drop${dragging ? ' is-dragging' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg>
                <span>Tap to upload · PDF, Excel, Word or photo, up to 10 MB</span>
              </label>
            )}
            <input
              id="q-file"
              type="file"
              className="qf-file-input"
              aria-labelledby="q-file-label"
              accept=".pdf,.xls,.xlsx,.csv,.doc,.docx,image/*"
              onChange={(e) => takeFile(e.target.files?.[0])}
            />
            {fileError && <p className="qf-error" role="alert">{fileError}</p>}
          </div>

          <button type="submit" className="btn btn-copper qf-submit">Get my quote</button>
          <p className="qf-help">Opens WhatsApp with your details filled in. No obligation.</p>
        </form>
      </div>
    </section>
  );
}
