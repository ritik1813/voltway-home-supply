import { createContext, useContext } from 'react';

export interface WaRequest {
  /** Place code for the WhatsApp reference, e.g. HERO, HDR, CHAT (see PROJECT.md). */
  place: string;
  /** Opening line of the message, e.g. "I'm planning a smart home." */
  intro?: string;
  projectType?: string;
}

export const WaFormContext = createContext<(request: WaRequest) => void>(() => {});

/** Opens the short details form; on send it opens WhatsApp with the details typed in. */
export const useWaForm = () => useContext(WaFormContext);
