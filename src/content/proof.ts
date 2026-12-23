import { checkHref } from "@/content/familien-seiten";

// The line with a parent's voice that follows the visitor down /familien.
// Auszüge aus echten Google-Bewertungen, Wortlaut nicht verändern (siehe
// reviews in familien.ts). Pro Abschnitt eine Stimme, die dazu passt.
export type Proof = {
  rating: string;
  cta: string;
  href: string;
  voices: Record<string, { quote: string; author: string }>;
};

export const proof = {
  rating: "5,0 auf Google",
  cta: "Kommt Ihre Hilfe an?",
  href: checkHref,
  /** Sections without a voice (reviews, forms) show no line */
  voices: {
    augenhoehe: {
      quote: "Für das Gefühl, gesehen und verstanden zu werden.",
      author: "Manuel C.",
    },
    versprechen: {
      quote: "mir immer wieder Mut gemacht",
      author: "Google-Bewertung",
    },
    ablauf: {
      quote: "für das Aufbauen von Selbstvertrauen",
      author: "Manuel C.",
    },
    angebote: {
      quote: "bestens aufgehoben & hervorragend begleitet",
      author: "Salih T.",
    },
    pakete: {
      quote: "Wir fühlten uns jederzeit gut informiert",
      author: "Salih T.",
    },
    geschichte: {
      quote: "du unglaublich geduldig bist",
      author: "Patty",
    },
    ansatz: {
      quote: "die mentale Stärkung",
      author: "Manuel C.",
    },
    about: {
      quote: "auch Freude am Lernen vermittelst",
      author: "Patty",
    },
    fragen: {
      quote: "die menschliche und persönliche Art",
      author: "Gretty G.",
    },
  },
} satisfies Proof;
