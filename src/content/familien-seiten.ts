// Die Familien-Seite ist kurz (Kopf, Erfolgsgeschichten, Augenhöhe,
// Versprechen). Alles Weitere steht auf eigenen Unterseiten, erreichbar über
// das Menü und die Karten am Ende der Familien-Seite (Entscheid Diego,
// 21. Dezember 2026). Reihenfolge = Reihenfolge im Menü und beim Weiterlesen.

type AudiencePage = {
  slug: string;
  label: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
};

/** The pages of one audience, same structure for Familien and Lehrbetriebe */
export type AudiencePages = {
  parent: { href: string; label: string };
  breadcrumbLabel: string;
  explore: { overline: string; headline: string };
  next: string;
  checkInvite: string;
  /** The next step: header, menu, footer and the end of every page */
  cta: {
    href: string;
    /** Phones */
    short: string;
    /** Large screens */
    medium: string;
    /** Menu on phones and entry page */
    long: string;
  };
  /** One sentence about us in the footer */
  mission: string;
  /** First words in the WhatsApp message, the visitor can change them */
  whatsappMessage: string;
  pages: (AudiencePage & { teaser: string })[];
  /** The page behind the next step */
  check: AudiencePage;
};

export const familienPages = {
  parent: { href: "/familien", label: "Familien" },
  breadcrumbLabel: "Sie sind hier",
  explore: {
    overline: "Mehr erfahren",
    headline: "Lesen Sie weiter, wo es Sie interessiert.",
  },
  next: "Weiterlesen",
  checkInvite:
    "Finden Sie in 3 Minuten heraus, wie Ihre Hilfe am besten ankommt.",
  cta: {
    href: "/familien/eltern-check",
    short: "Eltern-Check",
    medium: "Kommt Ihre Hilfe an?",
    long: "Kommt Ihre Hilfe bei Ihrem Kind an?",
  },
  mission:
    "Wir helfen Kindern, an sich zu glauben, indem wir ihre Stärken in den Mittelpunkt stellen.",
  whatsappMessage: "Grüezi, ich habe eine Frage zu Skills Tuning.",
  pages: [
    {
      slug: "so-funktionierts",
      label: "So funktioniert's",
      title: "So funktioniert Skills Tuning",
      teaser: "Drei Schritte und die Geschichte von Emanuele.",
      metaTitle: "So funktioniert Skills Tuning | Skills4Life",
      metaDescription:
        "Stärken entdecken, Erfolge sichtbar machen, Selbstvertrauen wächst. So begleitet Skills4Life Ihr Kind, Schritt für Schritt.",
    },
    {
      slug: "angebote",
      label: "Angebote",
      title: "Angebote und Pakete",
      teaser: "Primar, Sek, Gymi, Lehrabschluss und die passende Begleitung.",
      metaTitle: "Angebote für Primar, Sek, Gymi, Lehre | Skills4Life",
      metaDescription:
        "Skills Tuning für Primar, Sek, Gymi und Lehrabschluss, mit den Paketen Next Level Focus, Plus und Pro. In Zürich und online.",
    },
    {
      slug: "ansatz",
      label: "Unser Ansatz",
      title: "Unser Ansatz",
      teaser: "Warum Lernen und Psychologie zusammengehören.",
      metaTitle: "Unser Ansatz: Lernen und Psychologie | Skills4Life",
      metaDescription:
        "Diego und Carla verbinden Lernbegleitung und Psychologie. So findet Ihr Kind seine Stärken und sein Selbstvertrauen.",
    },
    {
      slug: "ueber-uns",
      label: "Über uns",
      title: "Über uns",
      teaser: "Das Team, unsere Unterstützer und Stimmen von Eltern.",
      metaTitle: "Über uns: Team und Stimmen von Eltern | Skills4Life",
      metaDescription:
        "Das Team von Skills4Life in Zürich, unsere Unterstützer und was Eltern über die Begleitung sagen.",
    },
    {
      slug: "fragen",
      label: "Fragen",
      title: "Häufige Fragen",
      teaser: "24 Fragen von Eltern, zu Nachhilfe, Gymi, Schule und Alltag.",
      metaTitle: "Häufige Fragen zu Nachhilfe, Gymi und Lehre | Skills4Life",
      metaDescription:
        "Antworten auf die Fragen von Eltern: Nachhilfe, Mathe, Gymivorbereitung, Lehrabschluss, Ablauf und Erstgespräch.",
    },
  ],
  check: {
    slug: "eltern-check",
    label: "Eltern-Check",
    title: "Eltern-Check",
    metaTitle: "Eltern-Check: Kommt Ihre Hilfe an? | Skills4Life",
    metaDescription:
      "Kostenlos und in 3 Minuten: Finden Sie heraus, wie Ihre Unterstützung Ihr Kind am besten stärkt. Mit erstem Tipp für zuhause.",
  },
} satisfies AudiencePages;

export const familienHref = (slug: string) => `/familien/${slug}`;

export const checkHref = familienPages.cta.href;
