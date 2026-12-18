// The line with a parent's voice that follows the visitor down /familien.
// Auszüge aus echten Google-Bewertungen, Wortlaut nicht verändern (siehe
// reviews in familien.ts). Pro Abschnitt eine Stimme, die dazu passt.
export const proof = {
  rating: "5,0 auf Google",
  cta: "Was braucht Ihr Kind?",
  href: "#standortbestimmung",
  /** Sections without a voice (reviews, forms) show no line */
  voices: {
    situation: {
      quote: "Für das Gefühl, gesehen und verstanden zu werden.",
      author: "Manuel C.",
    },
    augenhoehe: {
      quote: "die menschliche und persönliche Art",
      author: "Gretty G.",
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
      quote: "niemals aufgebe und positiv denke",
      author: "Emanuele",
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
      quote: "Für das Ermutigen",
      author: "Manuel C.",
    },
  } satisfies Record<string, { quote: string; author: string }>,
};
