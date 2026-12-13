// The four offers, the three packages and the questions about Skills Tuning.
//
// Nicht auf die Website (Entscheid Diego, Dezember 2026): Preise, Dauer einer
// Begleitung, die Wörter «Semester» und «Scorecard», Erfolgsversprechen.

/** Also used for the choice in the booking form */
export const offerNames = [
  "Skills Tuning Primar",
  "Skills Tuning Sek",
  "Skills Tuning Gymi",
  "Skills Tuning Lehrabschluss",
] as const;

export type OfferName = (typeof offerNames)[number];

export const offers = {
  overline: "Skills Tuning",
  headline: "Wir begleiten Ihr Kind durch die wichtigen Schritte.",
  lead: "Welcher Schritt steht bei Ihnen an?",
  forLabel: "Für wen",
  startLabel: "Wann starten",
  cta: "Erstgespräch anfragen",
  items: [
    {
      name: "Skills Tuning Primar",
      result: "Ihr Kind geht mit Selbstvertrauen in die Sek.",
      how: "Wir finden seine Stärken, bevor im Januar das wichtige Zeugnis kommt.",
      audience: "5. und 6. Klasse",
      start: "5. Klasse ab Februar, 6. Klasse ab August",
    },
    {
      name: "Skills Tuning Sek",
      result: "Ihr Kind glaubt wieder an sich und bleibt dran.",
      how: "Wir machen sichtbar, worin es gut ist, und bauen darauf Erfolge.",
      audience: "1. bis 3. Sek",
      start: "Ab Februar oder ab August",
    },
    {
      name: "Skills Tuning Gymi",
      result: "Ihr Kind geht mit Vertrauen statt Angst in die Prüfung.",
      how: "Wir stärken, was es schon kann, und bereiten es auf den Prüfungstag vor.",
      audience: "Vor der Aufnahmeprüfung ins Gymi, die FMS, HMS oder BMS",
      start: "Ab September",
    },
    {
      name: "Skills Tuning Lehrabschluss",
      result: "Mit Ruhe und Vertrauen zum Abschluss.",
      how: "Wir schliessen die Lücken und bauen auf dem auf, was schon da ist.",
      audience: "Lernende vor dem Lehrabschluss",
      start: "Ab Januar",
    },
  ] satisfies {
    name: OfferName;
    result: string;
    how: string;
    audience: string;
    start: string;
  }[],
  otherwise: {
    question: "Ihre Situation passt nicht genau?",
    answer: "Melden Sie sich einfach. Wir sagen Ihnen ehrlich, ob wir passen.",
  },
};

// Hinweis über den Angeboten, je nach Jahreszeit (Monate 1 bis 12).
// Grundlage: Jahreskalender des Kantons Zürich.
const seasonalNotes = [
  {
    months: [12, 1, 2],
    text: "Das Zwischenzeugnis macht Ihnen Sorgen? Jetzt ist der richtige Moment für den nächsten Schritt.",
  },
  {
    months: [4, 5, 6, 7, 8],
    text: "Im August beginnt das wichtige Jahr vor dem Übertritt. Planen Sie jetzt.",
  },
  {
    months: [9],
    text: "Die Gymiprüfung ist im März. Jetzt ist ein guter Zeitpunkt zum Starten.",
  },
  {
    months: [10, 11],
    text: "Im Frühling kommt der Lehrabschluss. Starten Sie im Januar mit Vertrauen.",
  },
];

/** The note for a month, or nothing in months without one (March) */
export function seasonalNote(month: number): string | undefined {
  return seasonalNotes.find((note) => note.months.includes(month))?.text;
}

export const packages = {
  overline: "So begleiten wir",
  headline: "So viel Begleitung, wie Ihr Kind braucht.",
  lead: "Jede Begleitung hat einen Anfang und ein Ziel. Welches Paket passt, schauen wir im Erstgespräch gemeinsam an.",
  recommended: "Unsere Empfehlung",
  cta: { label: "Kostenloses Erstgespräch anfragen", href: "#booking" },
  items: [
    {
      name: "Next Level Focus",
      summary: "Die Basis: Stärken finden und wöchentlich daran arbeiten.",
      includes: undefined,
      features: [
        "Standortbestimmung und Stärkenanalyse",
        "Wöchentliches Coaching",
        "Abschlussgespräch mit Plan",
      ],
      recommended: false,
    },
    {
      name: "Next Level Plus",
      summary: "Mit regelmässigen Gesprächen für Kind und Eltern.",
      includes: "Alles aus Focus, dazu:",
      features: [
        "Monatliches Stärken-Gespräch",
        "Elternbrief nach jeder Etappe",
        "Prüfungs- oder Gesprächssimulation",
      ],
      recommended: true,
    },
    {
      name: "Next Level Pro",
      summary: "Die intensive Begleitung vor einem wichtigen Stichtag.",
      includes: "Alles aus Plus, dazu:",
      features: [
        "Zusätzliche Einheiten vor dem Stichtag",
        "Intensivwoche in den Ferien",
        "Gespräche nur für die Eltern",
      ],
      recommended: false,
    },
  ],
};

type Question = {
  question: string;
  answer: string;
  /** Numbered steps below the answer */
  steps?: { title: string; text: string }[];
};

export const faq = {
  overline: "Häufige Fragen",
  headline: "Was Eltern uns fragen.",
  items: [
    {
      question: "Was ist Skills Tuning?",
      answer:
        "Wir finden heraus, worin ein Kind schon gut ist, und bauen darauf auf, bis es an sich glaubt. Vor allem vor grossen Schritten wie Sek, Gymi, Prüfung oder Lehre.",
    },
    {
      question: "Ist das Nachhilfe?",
      answer: "Nein. Nachhilfe übt die Schwäche. Wir machen die Stärke stark.",
    },
    {
      question: "Heisst «Tuning», dass mit meinem Kind etwas nicht stimmt?",
      answer:
        "Nein. Es ist nichts falsch mit Ihrem Kind. Wir finden, wo seine Stärken liegen, und lassen sie aufblühen.",
    },
    {
      question: "Wie läuft eine Begleitung ab?",
      answer: "In vier Schritten, mit einem Anfang und einem Ende.",
      steps: [
        {
          title: "Kostenloses Erstgespräch",
          text: "Wir sprechen mit Ihnen und Ihrem Kind. Wir hören zu und erklären Ablauf und Dauer.",
        },
        {
          title: "Standortbestimmung und Stärkenanalyse",
          text: "Wo steht Ihr Kind, und worin ist es schon gut?",
        },
        {
          title: "Begleitung in Etappen",
          text: "Jede Woche arbeitet ein Coach mit Ihrem Kind, ausgerichtet auf seine Stärken und das nächste Ziel.",
        },
        {
          title: "Abschluss mit Plan",
          text: "Am Ende steht das Ziel, zum Beispiel ein Zeugnis oder eine Prüfung. Danach geht Ihr Kind seinen Weg selbst.",
        },
      ],
    },
    {
      question: "Wie lange dauert eine Begleitung?",
      answer:
        "Jede Begleitung ist auf Ihr Kind zugeschnitten. Darum besprechen wir die Dauer im Erstgespräch. Sicher ist: Sie hat ein Ende.",
    },
    {
      question: "Was kostet eine Begleitung?",
      answer:
        "Der Preis gilt für die ganze Begleitung, nicht pro Stunde. Wir nennen ihn im Erstgespräch, wenn wir wissen, was Ihr Kind braucht.",
    },
    {
      question: "Versprechen Sie bessere Noten?",
      answer:
        "Nein. Noten und Prüfungen sind oft der Anlass. Das Ergebnis, an dem wir arbeiten, ist Selbstvertrauen.",
    },
  ] satisfies Question[],
};
