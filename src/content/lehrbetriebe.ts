import * as familien from "@/content/familien";
import { betriebsCheckHref } from "@/content/lehrbetriebe-seiten";
import * as familienPromise from "@/content/promise";
import * as familienProof from "@/content/proof";

// Texts for the page /lehrbetriebe and its subpages. Same structure as the
// Familien page, only the words differ (Entscheid Diego, 22. Dezember 2026).
//
// Nicht auf die Website: unsere Preise und ein Versprechen, dass keine Lehre
// aufgelöst wird.

export const hero: familien.Hero = {
  ...familien.hero,
  overline: "Skills Tuning für Lehrbetriebe",
  headline: {
    start: "Ihre Lernenden gehen gestärkt",
    prefix: "durch",
    endings: ["den Start.", "die Lehre.", "die BM.", "das QV."],
    full: "Ihre Lernenden gehen gestärkt durch den Start, die Lehre, die BM und das QV.",
  },
  leadStart: "Wer gehört wird, bleibt eher.",
  leadMore:
    "Wir geben Ihren Lernenden eine Vertrauensperson ausserhalb der Hierarchie. So kommen Probleme früh auf den Tisch.",
  cta: {
    label: "Was kosten uns Lehrabbrüche?",
    href: betriebsCheckHref,
    note: "Kostenloser Check · 45 Minuten",
  },
};

// Dieselben echten Bewertungen. Sie stammen von Familien, darum steht das im
// Titel. Stimmen von Lehrbetrieben kommen dazu, sobald es sie gibt.
export const reviews: familien.Reviews = {
  ...familien.reviews,
  strip: {
    ...familien.reviews.strip,
    headline: "So erleben Familien unsere Begleitung",
  },
  spotlight: {
    ...familien.reviews.spotlight,
    overline: "Stimmen aus der Begleitung von Familien",
  },
};

export const eyeLevel: familienPromise.EyeLevel = {
  overline: "Auf Augenhöhe",
  headline: ["Sie geben Ihr Bestes.", "Ihre Lernenden auch."],
  lead: "Trotzdem behalten 78 Prozent der belasteten Lernenden ihre Sorgen im Betrieb und in der Schule für sich. Das liegt an der Rolle, nicht an Ihnen: Wer beurteilt wird, zeigt sich lieber von der besten Seite.",
  image:
    "Darum geben wir Ihren Lernenden eine Person ausserhalb der Hierarchie. Sie hat Zeit, hört zu und vergibt keine Noten.",
  source: "Quelle: WorkMed 2025, Befragung von rund 45'000 Lernenden",
  rowLabel: "Was wir anders machen",
  previous: "Vorheriger Punkt",
  next: "Nächster Punkt",
  points: [
    {
      title: "Wir kennen den Druck.",
      text: "Neue Schule, neues Team, lange Tage: Unser Founder Diego hat seine eigene Lehre nach sechs Monaten abgebrochen. Er weiss, wie sich das anfühlt.",
    },
    {
      title: "Ihre Lernenden fühlen sich verstanden.",
      text: "Wir hören zu und nehmen sie ernst. So dürfen sie sagen, was wirklich los ist.",
    },
    {
      title: "Sie sehen früh, wie es läuft.",
      text: "Sie erfahren, wie es Ihren Lernenden insgesamt geht, ohne Namen. Was eine einzelne Person sagt, bleibt vertraulich.",
    },
  ],
};

export const promise: familienPromise.PromiseTexts = {
  ...familienPromise.promise,
  headline: "Lernende, die gestärkt durch die Lehre gehen.",
  lead: "Dafür arbeiten wir: Ihre Lernenden kennen ihre Stärken, haben jemanden zum Reden und gehen ihren Weg selbst. Dass keine Lehre aufgelöst wird, versprechen wir nicht.",
  answer: ["Wer gehört und gestärkt wird,", "bleibt eher."],
  notes: {
    ...familienPromise.promise.notes,
    title: "So klingt das in den Worten eines Schülers",
  },
  views: [
    {
      label: "Lernende",
      changes: [
        {
          before: "Sie sagen niemandem, wie es ihnen geht.",
          after: "Sie haben jemanden, dem sie es sagen dürfen.",
        },
        {
          before: "Sie denken: Da muss ich allein durch.",
          after: "Sie holen sich früh Unterstützung.",
        },
        {
          before: "Sie hören vor allem, was noch nicht klappt.",
          after: "Sie kennen ihre Stärken und bauen darauf auf.",
        },
        {
          before: "Sie wissen nicht, wie sie neben der Arbeit lernen sollen.",
          after: "Sie haben einen Plan und ihre eigene Lernstrategie.",
        },
        {
          before: "Sie zweifeln, ob sie am richtigen Ort sind.",
          after: "Sie wissen, was sie können und was sie brauchen.",
        },
      ],
    },
    {
      label: "Lehrbetrieb",
      changes: [
        {
          before: "Sie erfahren erst mit der Kündigung, was los war.",
          after: "Sie sehen früh, wenn etwas nicht passt.",
        },
        {
          before: "Nach einer Auflösung beginnt die Suche von vorn.",
          after: "Ihre Lernenden fühlen sich gehört und bleiben eher.",
        },
        {
          before: "Feedback zu geben kostet Kraft.",
          after: "Feedback gelingt auf Augenhöhe.",
        },
        {
          before: "Ihre Berufsbildner tragen schwierige Themen allein.",
          after: "Ihre Berufsbildner haben jemanden an ihrer Seite.",
        },
        {
          before: "Vor dem QV steigt der Druck für alle.",
          after:
            "Ihre Lernenden gehen vorbereitet und mit Selbstvertrauen in die Prüfung.",
        },
      ],
    },
  ],
  invite:
    "Finden Sie in 45 Minuten heraus, was Lehrabbrüche Ihren Betrieb kosten.",
  honest: {
    title: "Und wir sind ehrlich.",
    text: "Sind wir nicht die Richtigen für Ihren Betrieb, sagen wir es Ihnen. Geht es um den Lehrvertrag oder um eine schwere Belastung, vermitteln wir an die passende Fachstelle.",
  },
};

export const approach: familien.Approach = {
  ...familien.approach,
  headline: "Stärke zuerst. So funktioniert Skills Tuning im Betrieb.",
  steps: [
    {
      title: "Stärken entdecken",
      text: "Wir lernen Ihre Lernenden kennen und finden heraus, worin sie schon gut sind und was ihnen wichtig ist.",
    },
    {
      title: "Früh sehen, was los ist",
      text: "Ein Coach ausserhalb der Hierarchie fragt: Wie geht es dir wirklich? So kommen Probleme auf den Tisch, solange sie klein sind.",
    },
    {
      title: "Selbstvertrauen wächst",
      text: "Ihre Lernenden wissen, was sie können, und holen sich Hilfe, wenn sie sie brauchen. So gehen sie ihren Weg selbst.",
    },
  ],
  closing: "Von «Da muss ich allein durch» zu «Ich glaube an mich».",
};

export const lehrstart: familien.Approach = {
  ...familien.approach,
  overline: "Skills Tuning Lehrstart",
  headline: "Der Lehrstart, Schritt für Schritt.",
  rowLabel: "Sechs Schritte",
  steps: [
    {
      title: "In der ersten Woche",
      text: "Kennenlernen und Stärkenanalyse: Worin bist du gut, was ist dir wichtig?",
    },
    {
      title: "Nach einem Monat",
      text: "Einleben und eine eigene Lernstrategie für die Berufsfachschule. Sie erhalten die Ampel über alle Lernenden, ohne Namen: grün, gelb oder rot.",
    },
    {
      title: "Nach zwei Monaten",
      text: "Was läuft gut, was ist schwierig? Ihre Lernenden üben, Feedback zu holen und zu geben.",
    },
    {
      title: "Vor Ende der Probezeit",
      text: "Standortgespräch mit Berufsbildner und Lernenden: Ist das der richtige Ort, und was braucht es noch?",
    },
    {
      title: "Nach fünf Monaten",
      text: "Gleichgewicht zwischen Betrieb, Schule und Freizeit, dazu die Vorbereitung auf das erste Zeugnis.",
    },
    {
      title: "Nach sechs Monaten",
      text: "Was ist erreicht, wie geht es weiter? Sie erhalten einen Bericht über alle Lernenden, ohne Namen.",
    },
  ],
  closing: "Sie geben Raum und Zeit. Wir organisieren den Rest.",
};

// Diegos eigene Geschichte, von ihm am 22. Dezember 2026 freigegeben
export const story: familien.Story = {
  overline: "Die Geschichte von Diego, unserem Founder",
  headline: "«Es war nichts falsch mit mir.»",
  before: {
    label: "Vorher",
    title: "Zehn Bewerbungen, zehn Zusagen",
    text: "Ich war einer der Ersten in meinem Jahrgang mit einem Lehrvertrag. Ich habe eine Grossbank gewählt, mit Berufsmaturität, voller Begeisterung.",
  },
  turn: {
    label: "Dann",
    title: "Nach sechs Monaten war ich draussen",
    text: "Nicht wegen der Noten. Neue Schule, neues Team, um 6 Uhr aus dem Haus, um 18 Uhr zurück, danach Training. Ich war 15 und dachte: durchbeissen. Reden konnte ich mit niemandem. Danach kamen 80 Bewerbungen, zwei Einladungen und zwei Absagen.",
  },
  result: {
    title: "Es fehlte jemand, der fragt: Wie geht es dir wirklich?",
    text: "Eine Person ausserhalb der Hierarchie. Genau diese Person geben wir heute Ihren Lernenden.",
  },
};

const [diego, carla] = familien.foundation.people;

export const foundation: familien.Foundation = {
  ...familien.foundation,
  lead: "Wie jemand lernt und arbeitet, hat damit zu tun, wie er über sich denkt. Jede und jeder Lernende bringt eine eigene Geschichte mit. Daraus entsteht das Bild von sich selbst, und das lässt sich verändern. Wir zeigen Ihren Lernenden ihre Stärken, erarbeiten mit ihnen eine eigene Lernstrategie und hören zu, wenn es schwierig wird.",
  people: [
    {
      ...diego,
      text: [
        "Ich habe meine Lehre mit Berufsmaturität nach sechs Monaten abgebrochen. Nicht wegen der Noten, sondern weil alles auf einmal kam und ich mit niemandem reden konnte. Das hat meinen ganzen Selbstwert infrage gestellt.",
        "Erst als ich meine Stärken entdeckt habe, kamen die Erfolge, und mit ihnen das Vertrauen in mich selbst. Das möchte ich Ihren Lernenden mitgeben: Sie sind wertvoll, so wie sie sind.",
      ],
    },
    carla,
  ],
  note: "Wir begleiten Lernende. Das ersetzt keine Therapie, keine Abklärung durch Fachpersonen und keine Lehraufsicht.",
};

export const about: familien.About = {
  ...familien.about,
  teamStory:
    "Wir alle hatten es in der Schule oder in der Ausbildung nicht immer leicht. Unterwegs haben wir gelernt, unsere Stärken zu erkennen und darauf aufzubauen. Dieses Selbstvertrauen trägt uns bis heute, und genau das geben wir Ihren Lernenden weiter.",
};

const { voices } = familienProof.proof;

export const proof: familienProof.Proof = {
  ...familienProof.proof,
  cta: "Kostenlosen Check buchen",
  href: betriebsCheckHref,
  voices: { ...voices, lehrstart: voices.pakete },
};
