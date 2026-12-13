import type { OfferName } from "@/content/skills-tuning";

// Tells the booking form which offer a parent clicked on
const EVENT = "s4l:offer";

export function chooseOffer(offer: OfferName) {
  window.dispatchEvent(new CustomEvent<OfferName>(EVENT, { detail: offer }));
}

/** Returns a function that stops listening */
export function onOfferChosen(listener: (offer: OfferName) => void) {
  const handle = (event: Event) =>
    listener((event as CustomEvent<OfferName>).detail);
  window.addEventListener(EVENT, handle);
  return () => window.removeEventListener(EVENT, handle);
}
