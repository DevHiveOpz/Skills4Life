// What parents recognise, how we talk with children, and what changes.
// Über die Veränderung reden, nicht über die Leistung (Entscheid Diego,
// Dezember 2026). Keine Noten, keine Garantien. Vorher und nachher sind unsere
// eigenen Worte. Zitate von Kindern nur echt und mit Zustimmung der Eltern.

export const recognition = {
  headline: "Kommt Ihnen das bekannt vor?",
  signs: [
    "Nachhilfe, Lehrerwechsel, Verzicht: Sie haben schon alles versucht, und das Zeugnis wird trotzdem nicht besser.",
    "Jeden Abend Polizist spielen, statt einfach Mama oder Papa zu sein.",
    "Sie sehen, wie der Funke in Ihrem Kind kleiner wird.",
  ],
  answer: [
    "Mehr Nachhilfe ist nicht die Antwort.",
    "Mehr Selbstvertrauen schon.",
  ],
};

export const eyeLevel = {
  overline: "Auf Augenhöhe",
  headline: ["Sie geben Ihr Bestes.", "Ihr Kind auch."],
  lead: "Ihr Kind ist nicht faul. Oft reden Gross und Klein einfach aneinander vorbei. Was für Erwachsene logisch klingt, ist es in seinem Alter noch nicht. Das ist ganz normal.",
  image:
    "Gute Juniorentrainer gehen in die Knie, wenn sie mit einem Kind sprechen. Genau das machen wir.",
  points: [
    {
      title: "Wir kennen den Druck.",
      text: "Immer leisten, die Eltern stolz machen, ständig hören, was nicht gut ist: Das haben wir als Kinder selbst erlebt.",
    },
    {
      title: "Wir hören Ihrem Kind zu.",
      text: "Wir nehmen es ernst und finden mit ihm heraus, was es wirklich braucht.",
    },
    {
      title: "Wir übersetzen für Sie.",
      text: "So verstehen Sie, was in Ihrem Kind vorgeht, und finden Worte, die es stärken.",
    },
  ],
};

export const promise = {
  overline: "Unser Versprechen",
  headline: "Hilfe zur Selbsthilfe.",
  lead: "Wir versprechen keine Noten. Wir arbeiten dafür, dass Ihr Kind wieder strahlt und seinen Weg danach selbst geht.",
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
          after: "Sie verstehen, was Ihr Kind wirklich braucht.",
        },
        {
          before: "Sie erinnern und kontrollieren jeden Tag.",
          after: "Sie wissen, wie Sie es am besten unterstützen.",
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
  honest: {
    title: "Und wir sind ehrlich.",
    text: "Sind wir nicht die richtige Begleitung für Ihr Kind, sagen wir es Ihnen. Dann empfehlen wir Ihnen jemanden aus unserem Expertennetzwerk.",
  },
};
