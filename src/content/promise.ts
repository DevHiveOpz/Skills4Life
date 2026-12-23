// How we talk with children, and what changes for them and their parents.
// Über die Veränderung reden, nicht über die Leistung (Entscheid Diego,
// Dezember 2026). Keine Noten, keine Garantien. Vorher und nachher sind unsere
// eigenen Worte. Zitate von Kindern nur echt und mit Zustimmung der Eltern.

export type EyeLevel = {
  overline: string;
  headline: string[];
  lead: string;
  image: string;
  /** Where a number in the lead comes from */
  source?: string;
  rowLabel: string;
  previous: string;
  next: string;
  points: { title: string; text: string }[];
};

export const eyeLevel: EyeLevel = {
  overline: "Auf Augenhöhe",
  headline: ["Sie geben Ihr Bestes.", "Ihr Kind auch."],
  lead: "Ihr Kind ist nicht faul. Oft reden Gross und Klein einfach aneinander vorbei. Was für Erwachsene logisch klingt, ist es in seinem Alter noch nicht. Das ist ganz normal.",
  image:
    "Gute Juniorentrainer gehen in die Knie, wenn sie mit einem Kind sprechen. Genau das machen wir.",
  // Only for screen readers, the points slide sideways on phones
  rowLabel: "Was wir anders machen",
  previous: "Vorheriger Punkt",
  next: "Nächster Punkt",
  points: [
    {
      title: "Wir kennen den Druck.",
      text: "Immer leisten, die Eltern stolz machen, ständig hören, was nicht gut ist: Das haben wir als Kinder selbst erlebt.",
    },
    {
      title: "Ihr Kind fühlt sich verstanden.",
      text: "Wir hören ihm zu und nehmen es ernst. So finden wir mit ihm heraus, was es wirklich braucht.",
    },
    {
      title: "Sie finden die richtigen Worte.",
      text: "Wir übersetzen für Sie, was in Ihrem Kind vorgeht. So kommt an, was Sie wirklich sagen möchten.",
    },
  ],
};

export const promise = {
  overline: "Unser Versprechen: Hilfe zur Selbsthilfe",
  headline: "Ein Kind, das wieder strahlt.",
  lead: "Dafür arbeiten wir: Ihr Kind kennt seine Stärken, weiss, wie es am besten lernt, und geht seinen Weg selbst. Noten versprechen wir keine.",
  answer: [
    "Mehr Nachhilfe ist nicht die Antwort.",
    "Mehr Selbstvertrauen schon.",
  ],
  // Echte Blätter aus der Lernbegleitung, von Hand geschrieben, ohne Namen
  notes: {
    title: "So klingt das in den Worten eines Kindes",
    items: [
      {
        label: "Vorher",
        image: "/images/stimmen/vorher.jpg",
        alt: "Handgeschriebenes Blatt, durchgestrichen: Es isch kompliziert, ich check nöd. Das isch schwirig.",
      },
      {
        label: "Nachher",
        image: "/images/stimmen/nachher.jpg",
        alt: "Handgeschriebenes Blatt: Ich checks jetzt. Es isch nöd so schwirig, ich hans verstande. Ich bin guet.",
      },
    ],
  },
  switchLabel: "Für wen",
  before: "Heute",
  after: "Danach",
  // Only for screen readers, the changes slide sideways on phones
  previous: "Vorherige Veränderung",
  next: "Nächste Veränderung",
  views: [
    {
      label: "Ihr Kind",
      changes: [
        {
          before: "Es hört oft, was es nicht kann.",
          after: "Es kennt seine Stärken und baut darauf auf.",
        },
        {
          before: "Es denkt: Ich bin zu dumm.",
          after: "Es glaubt an sich und traut sich Neues zu.",
        },
        {
          before: "Es lernt nur, weil es muss.",
          after: "Es hat wieder Freude am Lernen.",
        },
        {
          before: "Es weiss nicht, wie es lernen soll.",
          after: "Es weiss selbst, wie es am besten lernt.",
        },
        {
          before: "Es misst seinen Wert an Noten.",
          after:
            "Es weiss, dass es wertvoll ist, unabhängig von seiner Leistung.",
        },
      ],
    },
    {
      label: "Sie als Eltern",
      changes: [
        {
          before: "Gespräche über die Schule enden im Streit.",
          after: "Sie sprechen mit Ihrem Kind auf Augenhöhe.",
        },
        {
          before: "Sie wissen nicht, was in ihm vorgeht.",
          after:
            "Sie verstehen, was Ihr Kind braucht, und wissen, wie Sie helfen.",
        },
        {
          before: "Sie erinnern und kontrollieren jeden Tag.",
          after:
            "Ihr Kind lernt selbständiger, und Sie haben den Abend zurück.",
        },
        {
          before: "Sie machen sich Sorgen um seine Zukunft.",
          after: "Sie glauben an Ihr Kind, und Ihr Kind spürt das.",
        },
        {
          before: "Sie tragen alles allein.",
          after: "Sie haben jemanden an Ihrer Seite.",
        },
      ],
    },
  ],
  invite: "Finden Sie in 3 Minuten heraus, wie Ihre Hilfe am besten ankommt.",
  honest: {
    title: "Und wir sind ehrlich.",
    text: "Sind wir nicht die richtige Begleitung für Ihr Kind, sagen wir es Ihnen. Dann empfehlen wir Ihnen jemanden aus unserem Expertennetzwerk.",
  },
};

export type PromiseTexts = typeof promise;
