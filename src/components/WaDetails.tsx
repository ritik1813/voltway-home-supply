import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { WhatsAppIcon } from './icons';
import { ORDER_VALUES, PROJECT_TYPES, waUrl } from './quoteOptions';
import { WaFormContext, type WaRequest } from './waContext';

// The short details form that every WhatsApp button on the home page opens first, so each chat
// arrives with the name, project type, rough order value and site. Every field is optional and
// "Skip" opens WhatsApp straight away, so the form never stands between a visitor and the chat.
export function WaDetailsProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState<WaRequest>({ place: 'PAGE' });
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState('');
  const [orderValue, setOrderValue] = useState('');
  const [site, setSite] = useState('');

  // Tells track.js that data-wa-form links are counted when the form is sent, not on the first tap.
  useEffect(() => {
    window.jpWaFormReady = true;
  }, []);

  const open = useCallback((next: WaRequest) => {
    setRequest(next);
    if (next.projectType) setProjectType(next.projectType);
    window.jpTrack?.event('wa_form_open', { place: next.place });
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      // Very old browsers without <dialog>: go straight to WhatsApp.
      window.open(waUrl(["Hi JP Pro Supply, I'd like a quote."]), '_blank', 'noopener');
    }
  }, []);

  const send = (withDetails: boolean) => {
    const lines = withDetails
      ? [
          `Hi JP Pro Supply, ${request.intro ?? "I'd like a quote."}`,
          '',
          name.trim() && `Name: ${name.trim()}`,
          projectType && `Project: ${projectType}`,
          orderValue && `Approx. order value: ${orderValue}`,
          site.trim() && `Site location: ${site.trim()}`,
          '',
          'Sent from jpprosupply.com',
        ]
      : [`Hi JP Pro Supply, ${request.intro ?? "I'd like a quote."}`];
    const url = waUrl(lines);
    // Only the project type and value band go to analytics, never the name or site.
    const tracked = window.jpTrack
      ? window.jpTrack.wa(url, request.place, 'contact_whatsapp', {
          project_type: (withDetails && projectType) || 'none',
          order_value: (withDetails && orderValue) || 'none',
          details: withDetails,
        })
      : url;
    window.open(tracked, '_blank', 'noopener');
    dialogRef.current?.close();
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(true);
  };

  return (
    <WaFormContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className="wa-dialog"
        aria-labelledby="wa-dialog-title"
        onClick={(e) => {
          // A click on the dimmed backdrop (the dialog element itself) closes it.
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <form className="wa-dialog-body" onSubmit={onSubmit}>
          <div className="wa-dialog-head">
            <span className="wa-dialog-icon"><WhatsAppIcon size={22} /></span>
            <div>
              <h2 id="wa-dialog-title">Chat on WhatsApp</h2>
              <p>A few details help us reply with prices faster. All optional.</p>
            </div>
            <button type="button" className="wa-dialog-close" aria-label="Close" onClick={() => dialogRef.current?.close()}>
              ×
            </button>
          </div>

          <div className="qf-field">
            <label htmlFor="wa-name">Your name</label>
            <input id="wa-name" type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <fieldset className="qf-field">
            <legend>What are you building?</legend>
            <div className="qf-chips">
              {PROJECT_TYPES.map((t) => (
                <label className="qf-chip" key={t.value}>
                  <input
                    type="radio"
                    name="wa-type"
                    value={t.value}
                    checked={projectType === t.value}
                    onChange={() => setProjectType(t.value)}
                  />
                  <span>{t.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="qf-row">
            <div className="qf-field">
              <label htmlFor="wa-value">Approx. order value</label>
              <select id="wa-value" value={orderValue} onChange={(e) => setOrderValue(e.target.value)}>
                <option value="">Choose</option>
                {ORDER_VALUES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
            <div className="qf-field">
              <label htmlFor="wa-site">Site location</label>
              <input id="wa-site" type="text" placeholder="e.g. Sector 82, Gurugram" value={site} onChange={(e) => setSite(e.target.value)} />
            </div>
          </div>

          <button type="submit" className="btn qf-wa-btn">
            <WhatsAppIcon size={20} />
            Open WhatsApp
          </button>
          <button type="button" className="wa-dialog-skip" onClick={() => send(false)}>
            Skip and open WhatsApp
          </button>
        </form>
      </dialog>
    </WaFormContext.Provider>
  );
}
