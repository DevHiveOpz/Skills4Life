import { checkHref } from "@/content/familien-seiten";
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
];

/** Picture of a station, the icons are in offer-path.tsx */
export type OfferIcon =
  "school" | "compass" | "graduation" | "award" | "start" | "talk";

export type Offers = {
  overline: string;
  headline: string;
  lead: string;
  forLabel: string;
  startLabel: string;
  cta: string;
  href: string;
  items: {
    name: string;
    icon: OfferIcon;
    /** Short name on the path */
    station: string;
    stationHint: string;
    result: string;
    how: string;
    audience: string;
    start: string;
  }[];
  otherwise: { question: string; answer: string };
};

export const offers: Offers = {
  overline: "Skills Tuning",
  headline: "Welcher Schritt steht bei Ihrem Kind an?",
  lead: "Wir begleiten Ihr Kind durch die wichtigen Schritte, mit einem Anfang und einem Ziel.",
  forLabel: "Für wen",
  startLabel: "Wann starten",
  cta: "Eltern-Check starten",
  href: checkHref,
  items: [
    {
      name: offerNames[0],
      icon: "school",
      station: "Primar",
      stationHint: "5. und 6. Klasse",
      result: "Ihr Kind geht mit Selbstvertrauen in die Sek.",
      how: "Wir finden seine Stärken früh, bevor im Januar das wichtige Zeugnis kommt.",
      audience: "5. und 6. Klasse",
      start: "5. Klasse ab Februar, 6. Klasse ab August",
    },
    {
      name: offerNames[1],
      icon: "compass",
      station: "Sek",
      stationHint: "1. bis 3. Sek",
      result: "Ihr Kind glaubt wieder an sich und bleibt dran.",
      how: "Wir zeigen ihm, worin es gut ist, und bauen darauf Erfolge. So lohnt es sich wieder, dranzubleiben.",
      audience: "1. bis 3. Sek",
      start: "Ab Februar oder ab August",
    },
    {
      name: offerNames[2],
      icon: "graduation",
      station: "Gymi",
      stationHint: "Vor der Aufnahmeprüfung",
      result: "Ihr Kind geht mit Vertrauen statt Angst in die Prüfung.",
      how: "Wir stärken, was es schon kann, und bereiten es auf den Prüfungstag vor. So weiss es, was kommt.",
      audience: "Vor der Aufnahmeprüfung ins Gymi, die FMS, HMS oder BMS",
      start: "Ab September",
    },
    {
      name: offerNames[3],
      icon: "award",
      station: "Lehre",
      stationHint: "Vor dem Lehrabschluss",
      result: "Mit Ruhe und Vertrauen zum Abschluss.",
      how: "Wir schliessen die Lücken Schritt für Schritt und bauen auf dem auf, was schon da ist.",
      audience: "Lernende vor dem Lehrabschluss",
      start: "Ab Januar",
    },
  ],
  otherwise: {
    question: "Ihre Situation passt nicht genau?",
    answer:
      "Melden Sie sich einfach. Wir sagen Ihnen ehrlich, ob wir passen. Wenn nicht, empfehlen wir Ihnen jemanden aus unserem Expertennetzwerk.",
  },
};

// Hinweis über den Angeboten, je nach Jahreszeit (Monate 1 bis 12).
// Grundlage: Jahreskalender des Kantons Zürich.
const seasonalNotes = [
  {
    months: [12, 1],
    text: "Ende Januar kommt das Zwischenzeugnis. Machen Sie jetzt den ersten Schritt.",
  },
  {
    months: [2],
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
  lead: "Jede Begleitung beginnt bei den Stärken Ihres Kindes und endet mit einem Plan. Welches Paket passt, finden wir im kostenlosen Erstgespräch gemeinsam heraus.",
  switchLabel: "Paket wählen",
  contentLabel: "Das ist dabei",
  notIncluded: "nicht enthalten",
  cta: { label: "Eltern-Check starten", href: checkHref },
  items: [
    {
      name: "Next Level Focus",
      level: "Focus",
      summary:
        "Die Basis: Ihr Kind entdeckt seine Stärken und seine eigene Art zu lernen.",
      includes: undefined,
      features: [
        {
          name: "Standortbestimmung und Stärkenanalyse",
          benefit: "Sie sehen, wo Ihr Kind steht und worin es gut ist.",
        },
        {
          name: "Lern-Check und eigene Lernstrategie",
          benefit: "Ihr Kind weiss, wie es am besten lernt.",
        },
        {
          name: "Wöchentliches Coaching",
          benefit: "Jede Woche ist jemand da, der an Ihr Kind glaubt.",
        },
        {
          name: "Abschlussgespräch mit Plan",
          benefit: "Ihr Kind weiss, wie es allein weitergeht.",
        },
      ],
      recommended: false,
    },
    {
      name: "Next Level Plus",
      level: "Plus",
      summary:
        "Unsere Empfehlung: Ihr Kind wird gestärkt, und Sie wissen immer, wo es steht.",
      includes: "Alles aus Focus, dazu:",
      features: [
        {
          name: "Monatliches Stärken-Gespräch",
          benefit: "Ihr Kind merkt, was ihm schon gelingt.",
        },
        {
          name: "Elternbrief nach jeder Etappe",
          benefit: "Sie wissen, was gerade passiert.",
        },
        {
          name: "Prüfungs- oder Gesprächssimulation",
          benefit: "Der grosse Tag fühlt sich vertraut an.",
        },
      ],
      recommended: true,
    },
    {
      name: "Next Level Pro",
      level: "Pro",
      summary:
        "Vor einem wichtigen Stichtag: mit mehr Zeit und mehr Übung, damit Ruhe einkehrt.",
      includes: "Alles aus Plus, dazu:",
      features: [
        {
          name: "Zusätzliche Einheiten vor dem Stichtag",
          benefit: "Mehr Sicherheit, wenn es zählt.",
        },
        {
          name: "Intensivwoche in den Ferien",
          benefit: "Eine Woche ganz für das eine Ziel.",
        },
        {
          name: "Gespräche nur für die Eltern",
          benefit: "Zeit für Ihre Fragen und Sorgen.",
        },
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

// Die Fragen enthalten bewusst die Wörter, nach denen Eltern bei Google suchen
// (Nachhilfe, Mathe, Gymivorbereitung, Lehrabschlussprüfung ...). Jede Antwort
// muss stimmen und für sich allein verständlich sein. Keine Wortlisten.
// Fakten zu Prüfungen und Übertritt: zh.ch, geprüft im Dezember 2026.
export type Faq = {
  overline: string;
  headline: string;
  topicsLabel: string;
  topics: { name: string; items: Question[] }[];
};

export const faq: Faq = {
  overline: "Häufige Fragen",
  headline: "Was Eltern uns fragen.",
  topicsLabel: "Thema wählen",
  topics: [
    {
      name: "Skills Tuning",
      items: [
        {
          question: "Was ist Skills Tuning?",
          answer:
            "Wir finden heraus, worin ein Kind schon gut ist, und bauen darauf auf, bis es an sich glaubt. Vor allem vor grossen Schritten wie Sek, Gymi, Prüfung oder Lehre.",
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
              title: "Standortbestimmung, Stärkenanalyse und Lern-Check",
              text: "Wo steht Ihr Kind, worin ist es schon gut, und wie lernt es am besten? Daraus entsteht seine eigene Lernstrategie.",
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
          question: "Was verspricht Skills4Life?",
          answer:
            "Hilfe zur Selbsthilfe. Ihr Kind soll seine Stärken kennen, wissen, wie es am besten lernt, und wieder Freude daran haben. Und Sie sollen verstehen, was Ihr Kind braucht und wie Sie es stärken können. Noten versprechen wir nicht.",
        },
        {
          question: "Was ist, wenn Skills4Life nicht zu uns passt?",
          answer:
            "Dann sagen wir es Ihnen offen. Wir haben ein Expertennetzwerk und empfehlen Ihnen jemanden, der besser helfen kann.",
        },
        {
          question: "Wie lange dauert eine Begleitung?",
          answer:
            "Jede Begleitung ist auf Ihr Kind zugeschnitten. Darum besprechen wir die Dauer im Erstgespräch. Sicher ist: Sie hat ein Ende.",
        },
        {
          question: "Was kostet eine Begleitung?",
          answer:
            "Der Preis gilt für die ganze Begleitung, nicht pro Stunde. Wir nennen ihn im Erstgespräch, wenn wir wissen, was Ihr Kind braucht. So wissen Sie vor dem Start genau, woran Sie sind.",
        },
      ],
    },
    {
      name: "Nachhilfe und Fächer",
      items: [
        {
          question: "Ist Skills Tuning Nachhilfe?",
          answer:
            "Nein. Nachhilfe übt die Schwäche. Wir machen die Stärke stark.",
        },
        {
          question: "Was ist Nachhilfe, und wann hilft sie?",
          answer:
            "Nachhilfe ist zusätzlicher Unterricht in einem Fach, oft in Mathematik, Deutsch, Französisch oder Englisch. Sie kann gut helfen, wenn ein einzelnes Thema fehlt, zum Beispiel nach einer Krankheit. Wenn einem Kind aber das Zutrauen fehlt, hilft noch mehr Stoff oft nicht weiter. Genau dort beginnen wir.",
        },
        {
          question:
            "Mein Kind braucht Nachhilfe in Mathe. Sind wir hier richtig?",
          answer:
            "Oft ja, wir beginnen nur an einem anderen Ort. Hinter «Ich kann kein Mathe» steckt häufig fehlendes Selbstvertrauen. Wir suchen zuerst, was Ihr Kind gut kann, und lassen es dort Erfolge erleben. Mit diesem Zutrauen geht es dann auch an die Mathematik. Mathe ist der Anlass, Selbstvertrauen das Ergebnis.",
        },
        {
          question: "Helfen Sie auch bei Deutsch, Französisch oder Englisch?",
          answer:
            "Ja, wenn das Fach für den nächsten Schritt Ihres Kindes wichtig ist. Wir arbeiten am Schulstoff, aber immer von den Stärken her. Wie das aussehen kann, zeigt die Geschichte von Emanuele: Seine Stärke war Englisch.",
        },
        {
          question:
            "Was ist der Unterschied zwischen Nachhilfe, Lerncoaching und Lernbegleitung?",
          answer:
            "Nachhilfe erklärt den Stoff eines Fachs. Lerncoaching zeigt, wie man lernt und plant. Unsere Lernbegleitung heisst Skills Tuning: Sie beginnt bei den Stärken Ihres Kindes, hat ein klares Ziel und ein Ende.",
        },
        {
          question: "Begleiten Sie Kinder nur in Zürich oder auch online?",
          answer:
            "Beides. Skills4Life ist in Zürich zuhause, und wir begleiten Kinder vor Ort oder online. Wenn Sie in Zürich Nachhilfe suchen und schon vieles versucht haben, lernen Sie uns im kostenlosen Erstgespräch kennen.",
        },
      ],
    },
    {
      name: "Gymi und Prüfungen",
      items: [
        {
          question: "Bieten Sie Gymivorbereitung in Zürich an?",
          answer:
            "Ja, sie heisst bei uns Skills Tuning Gymi. Wir bereiten Ihr Kind auf die Zentrale Aufnahmeprüfung (ZAP) im Kanton Zürich vor: für das Gymi, die FMS, die HMS oder die BMS. Geprüft werden Deutsch und Mathematik. Wir stärken, was Ihr Kind schon kann, und bereiten es auf den Prüfungstag vor.",
        },
        {
          question: "Wann soll die Vorbereitung auf die Gymiprüfung beginnen?",
          answer:
            "Wir empfehlen den Start ab September. Die Aufnahmeprüfung im Kanton Zürich findet im März statt. So bleibt genug Zeit, um in Ruhe Vertrauen aufzubauen.",
        },
        {
          question: "Mein Kind hat Prüfungsangst. Was hilft?",
          answer:
            "Angst wird oft kleiner, wenn ein Kind weiss, was es kann, und die Situation schon kennt. Darum machen wir Erfolge sichtbar. In den Paketen Plus und Pro üben wir die Prüfung vorher in einer Simulation. Ist die Angst sehr stark, gehört eine Fachperson dazu. Das sagen wir Ihnen offen.",
        },
        {
          question: "Helfen Sie bei der Lehrabschlussprüfung (QV)?",
          answer:
            "Ja, mit Skills Tuning Lehrabschluss. Das Qualifikationsverfahren, kurz QV, steht am Ende der Lehre. Wir schliessen die Lücken und bauen auf dem auf, was schon da ist. Ein guter Zeitpunkt für den Start ist ab Januar.",
        },
        {
          question:
            "Versprechen Sie bessere Noten oder eine bestandene Prüfung?",
          answer:
            "Nein. Noten und Prüfungen sind oft der Anlass. Das Ergebnis, an dem wir arbeiten, ist Selbstvertrauen.",
        },
      ],
    },
    {
      name: "Schule und Alltag",
      items: [
        {
          question: "Mein Kind hat schlechte Noten. Was können wir tun?",
          answer:
            "Schauen Sie zuerst auf das, was gelingt, auch ausserhalb der Schule. Ein Kind, das sich etwas zutraut, geht anders an das, was schwerfällt. Im Erstgespräch finden wir gemeinsam heraus, wo Ihr Kind steht und was der nächste Schritt ist.",
        },
        {
          question: "Welcher Lerntyp ist mein Kind?",
          answer:
            "Kinder lernen verschieden, aber feste Lerntypen wie «visuell» oder «auditiv» sind in der Forschung umstritten. Darum stecken wir kein Kind in eine Schublade. Im Lern-Check am Anfang finden wir mit ihm heraus, welche Wege bei ihm wirklich funktionieren. Daraus entsteht seine eigene Lernstrategie.",
        },
        {
          question: "Wie rede ich mit meinem Kind über die Schule?",
          answer:
            "Auf Augenhöhe. Fragen Sie zuerst, was gut gelaufen ist, und hören Sie zu, ohne gleich eine Lösung anzubieten. Was für Erwachsene logisch ist, ist es für ein Kind oft noch nicht. Wir helfen Ihnen, Ihr Kind besser zu verstehen und Worte zu finden, die es stärken.",
        },
        {
          question: "Bei den Hausaufgaben streiten wir nur noch. Was hilft?",
          answer:
            "Oft hilft es, wenn jemand von aussen das Lernen begleitet. Dann müssen Sie nicht mehr kontrollieren und können wieder einfach Mama oder Papa sein.",
        },
        {
          question: "Mein Kind ist nicht motiviert. Woran liegt das?",
          answer:
            "Was wie fehlende Motivation aussieht, ist oft fehlendes Zutrauen. Wer immer wieder hört, was er nicht kann, versucht es irgendwann nicht mehr. Kleine Erfolge drehen das um. Darum beginnen wir bei den Stärken.",
        },
        {
          question: "Sek A oder Sek B: Wie begleiten Sie den Übertritt?",
          answer:
            "Im Kanton Zürich beruht die Einteilung in die Sek auf einer Gesamtbeurteilung durch die Klassenlehrperson. Ein Wechsel ist auch später noch möglich. Mit Skills Tuning Primar finden wir in der 5. und 6. Klasse die Stärken Ihres Kindes, damit es mit Selbstvertrauen in die Sek geht.",
        },
      ],
    },
  ],
};
