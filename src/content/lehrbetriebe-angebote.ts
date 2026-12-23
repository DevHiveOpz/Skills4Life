import { betriebsCheckHref } from "@/content/lehrbetriebe-seiten";
import type { Faq, Offers } from "@/content/skills-tuning";

// The three offers for companies and their questions. No packages.
// Nicht auf die Website: unsere Preise. Sie sind Thema im Gespräch.

export const lehreOfferNames = [
  "Skills Tuning Lehrstart",
  "Skills Tuning Lehrzeit",
  "Skills Tuning Lehrabschluss",
];

export const offers: Offers = {
  overline: "Skills Tuning Lehre",
  headline: "Wo stehen Ihre Lernenden gerade?",
  lead: "Für jeden Abschnitt der Lehre gibt es ein eigenes Angebot, vom ersten Tag bis zum Abschluss.",
  forLabel: "Für wen",
  startLabel: "Wann",
  cta: "Kostenlosen Check buchen",
  href: betriebsCheckHref,
  items: [
    {
      name: lehreOfferNames[0],
      icon: "start",
      station: "Lehrstart",
      stationHint: "Gut ankommen",
      result: "Ihre neuen Lernenden kommen gut an.",
      how: "Wir treffen sie an festen Terminen, finden ihre Stärken und merken früh, wenn etwas nicht passt, noch vor dem Ende der Probezeit.",
      audience: "Alle neuen Lernenden",
      start: "In den ersten sechs Monaten der Lehre",
    },
    {
      name: lehreOfferNames[1],
      icon: "talk",
      station: "Lehrzeit",
      stationHint: "Halt, wenn es schwierig wird",
      result: "Ihre Lernenden haben Halt, wenn es schwierig wird.",
      how: "Sie melden sich selbst, vertraulich: bei Stress, Konflikten oder Zweifeln am Beruf. So kommen Probleme auf den Tisch, bevor sie zur Kündigung werden.",
      audience: "Alle Lernenden nach dem Lehrstart",
      start: "Vom siebten Monat bis zum Ende der Lehre",
    },
    {
      name: lehreOfferNames[2],
      icon: "award",
      station: "Abschluss",
      stationHint: "Stark ins Ziel",
      result: "Ihre Lernenden gehen mit Selbstvertrauen in die Prüfung.",
      how: "Mit einem Lernplan, der eigenen Lernstrategie und einem guten Umgang mit Stress. Wie viel Begleitung sie nutzen, entscheiden die Lernenden selbst.",
      audience: "Lernende mit Berufsmaturität oder vor dem QV",
      start: "Ab Beginn der BM und vor den Prüfungen",
    },
  ],
  otherwise: {
    question: "Nicht sicher, was passt?",
    answer:
      "Im kostenlosen Check schauen wir gemeinsam hin. Wir sagen Ihnen ehrlich, ob wir die Richtigen sind.",
  },
};

// Die Fragen enthalten bewusst die Wörter, nach denen Lehrbetriebe suchen
// (Lehrabbruch, Lehrvertragsauflösung, Probezeit, QV ...). Zahlen immer mit
// Quelle, Stand Dezember 2026.
export const faq: Faq = {
  overline: "Häufige Fragen",
  headline: "Was Lehrbetriebe wissen möchten.",
  topicsLabel: "Thema wählen",
  topics: [
    {
      name: "Skills Tuning",
      items: [
        {
          question: "Was ist Skills Tuning für Lehrbetriebe?",
          answer:
            "Wir geben Ihren Lernenden eine Vertrauensperson ausserhalb der Hierarchie. Sie hört zu, beurteilt nicht und stärkt, was die Lernenden schon gut können. Es gibt drei Angebote: Lehrstart, Lehrzeit und Lehrabschluss.",
        },
        {
          question: "Wie starten wir?",
          answer: "In drei Schritten.",
          steps: [
            {
              title: "Kostenloser Check der Auflösungen",
              text: "Wir rechnen in 45 Minuten mit Ihnen aus, was Lehrvertragsauflösungen Ihren Betrieb in den letzten drei Jahren gekostet haben.",
            },
            {
              title: "Passendes Angebot",
              text: "Wir empfehlen Ihnen, womit Sie beginnen, und erklären Ablauf und Preis.",
            },
            {
              title: "Kennenlernen",
              text: "Wir treffen Ihre Lernenden und sagen ihnen offen, was vertraulich bleibt.",
            },
          ],
        },
        {
          question: "Wie viel Aufwand haben wir als Betrieb?",
          answer:
            "Wenig. Sie geben Raum und Zeit für die Gespräche, wir organisieren den Rest.",
        },
        {
          question: "Was kostet Skills Tuning für Lehrbetriebe?",
          answer:
            "Das hängt davon ab, wie viele Lernende Sie haben und welches Angebot passt. Wir nennen Ihnen den Preis im Gespräch, bevor Sie sich entscheiden.",
        },
        {
          question: "Ist das Nachhilfe für Lernende?",
          answer:
            "Nein. Wir stärken Lernstrategie, Planung und Selbstvertrauen. Den Stoff einzelner Fächer unterrichten wir nicht, und die praktische Arbeit bleibt bei Ihnen im Betrieb.",
        },
      ],
    },
    {
      name: "Vertraulichkeit",
      items: [
        {
          question: "Was erfährt der Betrieb aus den Gesprächen?",
          answer:
            "Beim Lehrstart wissen Sie, wer teilnimmt. Bei Lehrzeit und Lehrabschluss sehen Sie nur, wie viel das Angebot insgesamt genutzt wird. Dazu erhalten Sie Themen über alle Lernenden, ohne Namen.",
        },
        {
          question: "Warum erfahren wir nicht, was eine einzelne Person sagt?",
          answer:
            "Weil Lernende nur dann offen reden. Was sie sagen, geben wir nur mit ihrer Einwilligung weiter, zum Beispiel für ein gemeinsames Standortgespräch. Die einzige Ausnahme ist akute Gefahr für Leib und Leben. Das sagen wir den Lernenden von Anfang an.",
        },
        {
          question:
            "Warum sprechen Lernende nicht einfach mit dem Berufsbildner?",
          answer:
            "Oft ist das Verhältnis gut. Aber wer beurteilt wird, zeigt sich gern von der besten Seite. 78 Prozent der belasteten Lernenden haben im Betrieb oder in der Schule nie über ihre Belastung gesprochen (WorkMed 2025). Eine Person von aussen macht es leichter.",
        },
        {
          question: "Was passiert bei schweren psychischen Problemen?",
          answer:
            "Dann gehört eine Fachperson dazu. Wir begleiten, wir machen keine Therapie. Wir helfen den Lernenden, die passende Fachstelle zu finden.",
        },
      ],
    },
    {
      name: "Lehrabbruch",
      items: [
        {
          question: "Wie häufig sind Lehrvertragsauflösungen in der Schweiz?",
          answer:
            "Bei 24 Prozent der Lernenden, die 2020 begonnen haben, wurde der Lehrvertrag vorzeitig aufgelöst (Bundesamt für Statistik, Dezember 2026). Rund 62 Prozent der Auflösungen fallen ins erste Lehrjahr.",
        },
        {
          question: "Was sind die Gründe für einen Lehrabbruch?",
          answer:
            "Lernende nennen am häufigsten, dass der Beruf nicht passte (27 Prozent), dann psychische Probleme (21 Prozent) und Probleme im Betrieb (19 Prozent). Das zeigt eine Befragung von rund 45'000 Lernenden (WorkMed 2025).",
        },
        {
          question: "Was kostet ein Lehrabbruch den Betrieb?",
          answer:
            "Eine Auflösung im ersten Jahr kostet bei einer dreijährigen Lehre geschätzt 14'100 bis 27'750 Franken, bei einer vierjährigen 22'150 bis 40'290 Franken. Das ist unsere eigene Berechnung mit Zahlen der Eidgenössischen Hochschule für Berufsbildung (EHB 2025). Im kostenlosen Check rechnen wir es für Ihren Betrieb aus.",
        },
        {
          question: "Verhindert Skills Tuning Lehrabbrüche?",
          answer:
            "Das können wir nicht garantieren. Manchmal ist ein Wechsel auch der richtige Weg. Wir sorgen dafür, dass Ihre Lernenden früh jemanden zum Reden haben und Sie früh sehen, wie es läuft. Unser Angebot für Lehrbetriebe ist neu, darum nennen wir noch keine eigenen Zahlen zur Wirkung.",
        },
        {
          question: "Es gibt kostenlose Beratungsstellen. Warum Skills Tuning?",
          answer:
            "Diese Stellen sind wichtig, und wir verweisen gern auf sie. Sie helfen, wenn sich jemand meldet. Wir sind ab dem ersten Tag da und kennen Ihre Lernenden schon, bevor es schwierig wird. Bei Fragen zum Lehrvertrag verweisen wir an die Lehraufsicht.",
        },
      ],
    },
    {
      name: "Alltag und QV",
      items: [
        {
          question: "Wie unterstützen Sie unsere Berufsbildner?",
          answer:
            "Mit dem Workshop «Feedback auf Augenhöhe». Feedback zu geben ist für 41 Prozent der Betriebe die grösste Schwierigkeit in der Ausbildung (Nahtstellenbarometer, August 2026). Dazu kommen das Standortgespräch vor Ende der Probezeit und der Bericht nach dem Lehrstart.",
        },
        {
          question: "Was hilft Lernenden in der Probezeit?",
          answer:
            "Gut ankommen, die eigenen Stärken kennen und jemanden haben, der nachfragt. Darum sind unsere Termine am Anfang am dichtesten. Vor dem Ende der Probezeit klären wir gemeinsam, ob es der richtige Ort ist.",
        },
        {
          question: "Helfen Sie bei Berufsmaturität und QV?",
          answer:
            "Ja, mit Skills Tuning Lehrabschluss. Wir planen mit den Lernenden das Lernen für Lehre und Berufsmaturität, finden ihre eigene Lernstrategie und üben den Umgang mit Stress. Das Bestehen einer Prüfung versprechen wir nicht.",
        },
        {
          question: "Begleiten Sie Lernende vor Ort oder online?",
          answer:
            "Beides. Skills4Life ist in Zürich zuhause. Wir kommen zu Ihnen in den Betrieb oder treffen Ihre Lernenden online.",
        },
      ],
    },
  ],
};
