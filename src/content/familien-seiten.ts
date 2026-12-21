// Die Familien-Seite ist kurz (Kopf, Erfolgsgeschichten, Augenhöhe,
// Versprechen). Alles Weitere steht auf eigenen Unterseiten, erreichbar über
// das Menü und die Karten am Ende der Familien-Seite (Entscheid Diego,
// 21. Dezember 2026). Reihenfolge = Reihenfolge im Menü und beim Weiterlesen.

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
} as const;

export type FamilienPageSlug = (typeof familienPages.pages)[number]["slug"];

export const familienHref = (slug: string) => `/familien/${slug}`;

export const checkHref = familienHref(familienPages.check.slug);
