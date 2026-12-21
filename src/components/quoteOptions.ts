// Shared by the quote form, the WhatsApp details form and the hero's "What are you building?" buttons.
export const WHATSAPP_NUMBER = '919310765871';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const PROJECT_TYPES = [
  { value: 'Home / villa', label: 'Home or villa' },
  { value: 'Office / fit-out', label: 'Office' },
  { value: 'Factory / warehouse', label: 'Factory or warehouse' },
  { value: 'Building / builder floor', label: 'Builder or contractor' },
  { value: 'Architect / designer', label: 'Architect or designer' },
] as const;

export const ORDER_VALUES = ['₹50,000 – 1 lakh', '₹1–5 lakh', '₹5–25 lakh', '₹25 lakh+'] as const;

export function waUrl(lines: (string | null | false | undefined)[]) {
  const text = lines.filter((line): line is string => typeof line === 'string').join('\n');
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}
