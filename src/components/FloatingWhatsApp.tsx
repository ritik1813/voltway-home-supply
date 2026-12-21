import { WhatsAppIcon } from './icons';
import { WHATSAPP_URL } from './quoteOptions';
import { useWaForm } from './waContext';

// Opens the shared WhatsApp details form (WaDetails.tsx), like every other WhatsApp button on the home page.
export function FloatingWhatsApp() {
  const openWa = useWaForm();
  return (
    <div className="wa-widget">
      <a
        href={WHATSAPP_URL}
        className="float-wa"
        aria-label="Chat with JP Pro Supply on WhatsApp"
        data-wa-form
        onClick={(e) => {
          e.preventDefault();
          openWa({ place: 'CHAT' });
        }}
      >
        <WhatsAppIcon size={27} />
      </a>
    </div>
  );
}
