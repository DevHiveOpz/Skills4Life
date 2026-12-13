// Texts for the page /familien. Change wording here, not in the components.

export const hero = {
  overline: "Skills Tuning für Familien",
  headline: "Jedes Kind hat Potenzial.",
  // Handys zeigen nur den ersten Satz, damit das Video Platz hat
  leadStart: "Es ist nichts falsch mit Ihrem Kind.",
  leadMore:
    "Mit Skills Tuning finden wir seine Stärken, bauen darauf Erfolge, und sein Selbstvertrauen wächst Schritt für Schritt.",
  cta: {
    label: "Situation Ihres Kindes einschätzen",
    href: "#standortbestimmung",
    note: "Kostenlos · 3 Minuten",
  },
  video: {
    src: "/videos/unterricht.mp4",
    // Schärfere Fassung für grosse Bildschirme
    srcLarge: "/videos/unterricht-gross.mp4",
    poster: "/images/hero-unterricht.jpg",
    alt: "Diego sitzt lachend mit einem Schüler am Lerntisch",
    pause: "Video anhalten",
    play: "Video abspielen",
  },
};

type Review = {
  quote: string;
  author: string;
};

// Auszüge aus echten Google-Bewertungen, Wortlaut nicht verändern.
// Ohne schriftliche Zustimmung der Eltern keine Namen von Kindern und
// Jugendlichen nennen. Eltern nur mit Vorname und Initiale.
export const reviews = {
  rating: "5,0 von 5 Sternen, 27 Bewertungen auf Google",
  strip: {
    headline: "Erfolgsgeschichten von Familien",
    sliderLabel: "Bewertungen von Familien",
    items: [
      {
        quote:
          "Wir sind sehr dankbar, Skills4Life gefunden zu haben. … Besonders schätzen wir die flexible Terminplanung sowie die menschliche und persönliche Art, mit der die Schülerinnen und Schüler begleitet werden.",
        author: "Gretty G., Elternteil",
      },
      {
        quote:
          "Wir haben eng zusammengearbeitet, und ich habe gelernt, dass es okay ist, Fehler zu machen – solange man sie anerkennt und daraus lernt. Diese Sicherheit hat mir geholfen, den Stoff wirklich zu durchdringen.",
        author: "Google-Bewertung nach der FMS-Vorbereitung",
      },
      {
        quote:
          "Ich würde dich weiterempfehlen, weil du nicht nur fachlich unterstützt, sondern auch Freude am Lernen vermittelst und du unglaublich geduldig bist.",
        author: "Patty, Elternteil",
      },
      {
        quote:
          "Dank Diegos Flexibilität und dem Online-Mathematikunterricht können wir die Lektionen genau auf seine Trainingszeiten abstimmen.",
        author: "Jose V., Elternteil (aus dem Spanischen übersetzt)",
      },
      {
        quote:
          "Sowohl wir Eltern als auch der Lernende waren äusserst zufrieden. Wir fühlten uns jederzeit gut informiert, bestens aufgehoben & hervorragend begleitet.",
        author: "Salih T., Elternteil",
      },
      {
        quote:
          "Ich bekomme jedes Mal ein viel besseres Verständnis für den Stoff, den ich am lernen bin, da er sehr nachvollziehbar erklärt. Ich fühle mich ausserdem sicherer bei den Prüfungen …",
        author: "Google-Bewertung zur Prüfungsvorbereitung",
      },
    ] satisfies Review[],
  },
  spotlight: {
    overline: "Stimmen",
    previous: "Vorherige Stimme zeigen",
    next: "Nächste Stimme zeigen",
    items: [
      {
        quote:
          "Ich bin von Herzen dankbar für die Unterstützung, nicht nur fachlich und methodisch, sondern vor allem auch für die mentale Stärkung. Für das Ermutigen, für das Aufbauen von Selbstvertrauen. Für das Gefühl, gesehen und verstanden zu werden.",
        author: "Manuel C., Elternteil",
      },
      {
        quote:
          "Am wichtigsten ist jedoch, an mich selbst zu glauben: dass ich es schaffen kann, dass ich gut bin, niemals aufgebe und positiv denke.",
        author: "Emanuele",
      },
      {
        quote:
          "Diego, du hast mehr an mich geglaubt, als ich selbst an mich geglaubt habe, und mir immer wieder Mut gemacht, dass ich es schaffen werde.",
        author: "Google-Bewertung zur Prüfungsvorbereitung",
      },
    ] satisfies Review[],
  },
};

export type Person = {
  name: string;
  role: string;
  image: string;
};

// «Psychologin» ist in der Schweiz ein geschützter Titel (PsyG Art. 4 und 45)
// und setzt einen anerkannten Master voraus. Darum hier nur abgeschlossene
// Ausbildungen nennen und keine Berufsbezeichnung, die nach diesem Titel klingt.
export const foundation = {
  overline: "Unser Ansatz",
  headline: "Lernen und Psychologie gehören zusammen.",
  lead: "Wir glauben: Jedes Kind hat Potenzial. Oft wurde ihm nur zu lange gesagt, was es nicht kann. Wenn ein Kind erlebt, worin es gut ist, beginnt es an sich zu glauben. Und mit diesem Glauben traut es sich auch an das, was schwerfällt.",
  people: [
    {
      name: "Diego",
      role: "Gründer und Geschäftsführer",
      degree: "B.Sc. in Betriebswirtschaftslehre",
      text: "«Mir sagte man, ich sei schlecht in Deutsch. Heute unterrichte ich Deutsch. Es lag nicht an mir. Mir fehlte jemand, der meine Stärken sieht. Darum gibt es Skills4Life.»",
      image: "/images/team/diego-portraet.jpg",
    },
    {
      name: "Carla",
      role: "Psychologisches Wissen und Coaching",
      degree: "B.Sc. in Psychologie",
      text: "Carla bringt das psychologische Wissen ein und führt die monatlichen Stärken-Gespräche. Im Mittelpunkt steht die Frage, was Kinder stärkt und was ihnen Mut macht.",
      image: "/images/team/carla.jpg",
    },
  ],
  note: "Wir begleiten beim Lernen. Das ersetzt keine Therapie und keine Abklärung durch Fachpersonen.",
};

export const about = {
  overline: "Wer wir sind",
  headline: "Wir kennen das Gefühl von innen.",
  teamStory:
    "Wir alle hatten es in der Schule nicht immer leicht. Unterwegs haben wir gelernt, unsere Stärken zu erkennen und darauf aufzubauen. Dieses Selbstvertrauen trägt uns bis heute.",
  teamLabel: "Unser Team",
  team: [
    {
      name: "Diego Muñiz Baez",
      role: "Gründer und Geschäftsführer, B.Sc. in Betriebswirtschaftslehre",
      image: "/images/team/diego.jpg",
    },
    {
      name: "Alilia Katumba",
      role: "Studentin, Universität Genf (UNIGE)",
      image: "/images/team/alilia-katumba.jpg",
    },
    {
      name: "Natascha Katumba",
      role: "Studentin, Universität St.Gallen (HSG)",
      image: "/images/team/natascha-katumba.jpg",
    },
    {
      name: "Sarah Schildknecht",
      role: "Studentin Maschinenbau, ETH Zürich",
      image: "/images/team/sarah.jpg",
    },
    {
      name: "Til Haumann",
      role: "Master in Chemie, ETH Zürich",
      image: "/images/team/til.jpg",
    },
    {
      name: "Seraphin",
      role: "Student, ZHAW",
      image: "/images/team/seraphin.jpg",
    },
    {
      name: "Laura",
      role: "Schweizer gymnasiale Matura, Profil Neusprachen",
      image: "/images/team/laura.jpg",
    },
  ] satisfies Person[],
  supportLabel: "Begleitet und unterstützt von",
  coach: {
    name: "Marc Bernegger",
    role: "Job- und Business-Mindset-Coach",
    image: "/images/team/marc-bernegger.jpg",
  } satisfies Person,
  program: {
    name: "HSLU Smart-up",
    role: "Förderprogramm der Hochschule Luzern",
    image: "/images/team/hslu-smart-up.jpg",
    alt: "Logo HSLU Hochschule Luzern Smart-up",
  },
  sliderLabel: "Team von Skills4Life",
  previous: "Vorherige Personen zeigen",
  next: "Weitere Personen zeigen",
};
