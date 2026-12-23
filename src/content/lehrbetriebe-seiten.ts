import type { AudiencePages } from "@/content/familien-seiten";

// Skills Tuning für Lehrbetriebe: gleicher Aufbau wie bei den Familien, eine
// kurze Hauptseite und eigene Unterseiten (Entscheid Diego, 22. Dezember 2026).
// Reihenfolge = Reihenfolge im Menü und beim Weiterlesen.
export const lehrbetriebePages = {
  parent: { href: "/lehrbetriebe", label: "Lehrbetriebe" },
  breadcrumbLabel: "Sie sind hier",
  explore: {
    overline: "Mehr erfahren",
    headline: "Lesen Sie weiter, wo es Sie interessiert.",
  },
  next: "Weiterlesen",
  checkInvite:
    "Finden Sie in 45 Minuten heraus, was Lehrabbrüche Ihren Betrieb kosten.",
  cta: {
    href: "/lehrbetriebe/check",
    short: "Check buchen",
    medium: "Kostenloser Check",
    long: "Kostenlosen Check buchen",
  },
  mission:
    "Wir helfen Lernenden, an sich zu glauben, indem wir ihre Stärken in den Mittelpunkt stellen.",
  whatsappMessage:
    "Grüezi, ich habe eine Frage zu Skills Tuning für Lehrbetriebe.",
  pages: [
    {
      slug: "so-funktionierts",
      label: "So funktioniert's",
      title: "So funktioniert Skills Tuning",
      teaser: "Drei Schritte und die Geschichte von Diego.",
      metaTitle: "Skills Tuning im Lehrbetrieb: So funktioniert's",
      metaDescription:
        "Stärken entdecken, früh sehen, was los ist, Selbstvertrauen wächst. So begleitet Skills4Life Ihre Lernenden, Schritt für Schritt.",
    },
    {
      slug: "angebote",
      label: "Angebote",
      title: "Unsere Angebote",
      teaser: "Lehrstart, Lehrzeit und Lehrabschluss.",
      metaTitle: "Lehrstart, Lehrzeit, Lehrabschluss | Skills4Life",
      metaDescription:
        "Drei Angebote für Lehrbetriebe: gut ankommen, Halt in der Lehrzeit und mit Selbstvertrauen in BM-Prüfung und QV. In Zürich und online.",
    },
    {
      slug: "ansatz",
      label: "Unser Ansatz",
      title: "Unser Ansatz",
      teaser: "Warum Lernen und Psychologie zusammengehören.",
      metaTitle: "Unser Ansatz für Lernende | Skills4Life",
      metaDescription:
        "Diego und Carla verbinden Lernbegleitung und Psychologie. So finden Ihre Lernenden ihre Stärken und ihr Selbstvertrauen.",
    },
    {
      slug: "ueber-uns",
      label: "Über uns",
      title: "Über uns",
      teaser: "Das Team, unsere Unterstützer und Stimmen aus der Begleitung.",
      metaTitle: "Das Team hinter Skills Tuning | Skills4Life",
      metaDescription:
        "Das Team von Skills4Life in Zürich, unsere Unterstützer und Stimmen aus unserer Begleitung.",
    },
    {
      slug: "fragen",
      label: "Fragen",
      title: "Häufige Fragen",
      teaser: "Zu Ablauf, Vertraulichkeit, Lehrabbruch, BM und QV.",
      metaTitle: "Häufige Fragen von Lehrbetrieben | Skills4Life",
      metaDescription:
        "Antworten für Lehrbetriebe: Lehrvertragsauflösung, Probezeit, Vertraulichkeit, Feedback, Berufsmaturität, QV und Ablauf.",
    },
  ],
  check: {
    slug: "check",
    label: "Kostenloser Check",
    title: "Check der Auflösungen",
    metaTitle: "Was kosten Lehrabbrüche Ihren Betrieb? | Skills4Life",
    metaDescription:
      "Kostenlos und in 45 Minuten: Wir rechnen mit Ihnen aus, was die Lehrvertragsauflösungen der letzten drei Jahre gekostet haben.",
  },
} satisfies AudiencePages;

export const lehrbetriebeHref = (slug: string) => `/lehrbetriebe/${slug}`;

export const betriebsCheckHref = lehrbetriebePages.cta.href;
