import { checkHref } from "@/content/familien-seiten";
// Texts for the page /familien. Change wording here, not in the components.

export const hero = {
  overline: "Skills Tuning für Familien",
  // Der Anfang bleibt stehen, das Ende wird getippt und wechselt
  headline: {
    start: "Ihr Kind geht mit Selbstvertrauen",
    /** Stays in front of the typed words */
    prefix: "durch",
    endings: ["die Primar.", "die Sek.", "das Gymi.", "die Lehre."],
    /** The whole sentence for screen readers and search engines */
    full: "Ihr Kind geht mit Selbstvertrauen durch die Primar, die Sek, das Gymi und die Lehre.",
  },
  // Handys zeigen nur den ersten Satz, damit das Video Platz hat
  leadStart: "Mehr Freude. Mehr Ruhe zuhause.",
  leadMore:
    "Jedes Kind hat Potenzial. Wir finden seine Stärken, bauen darauf Erfolge und zeigen ihm, wie es am besten lernt.",
  cta: {
    label: "Kommt Ihre Hilfe bei Ihrem Kind an?",
    href: checkHref,
    note: "Kostenlos · 3 Minuten · 5,0 auf Google",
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

export const approach = {
  overline: "So gehen wir vor",
  headline: "Stärke zuerst. So funktioniert Skills Tuning.",
  // Only for screen readers, the steps slide sideways on phones
  rowLabel: "Drei Schritte",
  previous: "Vorheriger Schritt",
  next: "Nächster Schritt",
  steps: [
    {
      title: "Stärken entdecken",
      text: "Wir finden heraus, worin Ihr Kind schon gut ist. Der Lern-Check zeigt, wie es am besten lernt.",
    },
    {
      title: "Erfolge sichtbar machen",
      text: "Jede Woche arbeitet ein Coach mit Ihrem Kind, in kleinen Etappen. So sieht es selbst, dass es vorwärtsgeht.",
    },
    {
      title: "Selbstvertrauen wächst",
      text: "Jetzt traut sich Ihr Kind auch an das, was schwerfällt. Und es geht seinen Weg selbst.",
    },
  ],
  closing: "Von «Ich kann das nicht» zu «Ich glaube an mich».",
};

// Emanuele: schriftliche Zustimmung der Eltern liegt vor, nur Vorname
export const story = {
  overline: "Die Geschichte von Emanuele",
  headline: "Es ging nie um Mathe.",
  before: {
    label: "Vorher",
    title: "Ein Jahr Mathe-Nachhilfe",
    text: "Mathe war seine «Schwäche». Zuhause gab es zwar weniger Diskussionen. Aber die Noten blieben knapp genügend, und für das Zeugnis und die Bewerbungen reichte es nicht.",
  },
  turn: {
    label: "Dann",
    title: "Die Frage: Worin ist er stark?",
    text: "Die Antwort war Englisch. In drei Monaten haben wir ihn auf die B2-Prüfung vorbereitet. Woche für Woche sah er, dass er besser wird.",
  },
  result: {
    title: "B2 First bestanden. Mit 13 Jahren.",
    text: "Er hat mit dem angefangen, was er gut kann. Mit dem Erfolg kam das Selbstvertrauen.",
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
  lead: "Wie ein Kind lernt, hat damit zu tun, wie es über sich denkt. Jedes Kind hat seine eigene Geschichte. Daraus entsteht sein Bild von sich selbst, und das lässt sich verändern. Wir zeigen jedem Kind seine Stärken, erarbeiten mit ihm eine eigene Lernstrategie und begleiten die Eltern dabei.",
  people: [
    {
      name: "Diego",
      role: "Founder, Lerncoaching und Stärkenförderung",
      degree: "B.Sc. in Betriebswirtschaftslehre",
      text: [
        "Ich habe ständig gehört, worin ich besser werden muss. Mein Blick war immer auf meinen Schwächen. So wächst kein Selbstvertrauen. Erst als ich meine Stärken entdeckt habe, kamen die Erfolge, und mit ihnen das Vertrauen in mich selbst.",
        "Bis ich 20 war, hing mein Selbstwert an meiner Leistung. Mich davon zu lösen, war das Wertvollste, was ich je gelernt habe. Das möchte ich jedem Kind mitgeben: Es ist wertvoll, so wie es ist.",
      ],
      image: "/images/team/diego-portraet.jpg",
    },
    {
      name: "Carla",
      role: "Co-Founder, Psychologie und Potenzialentwicklung",
      degree: "B.Sc. in Psychologie",
      text: [
        "Ich habe Psychologie studiert und dabei verstanden: Der Mensch entwickelt sich durch seine Erfahrungen und durch die Art, wie er darauf reagiert. Doch was sich entwickelt hat, kann sich auch verändern.",
        "Ich unterstütze junge Menschen dabei, ihre Stärken zu erkennen, auszubauen und zu echten Fähigkeiten weiterzuentwickeln.",
      ],
      image: "/images/team/carla.jpg",
    },
  ],
  note: "Wir begleiten beim Lernen. Das ersetzt keine Therapie und keine Abklärung durch Fachpersonen.",
};

export const about = {
  overline: "Wer wir sind",
  headline: "Wir kennen das Gefühl von innen.",
  teamStory:
    "Wir alle hatten es in der Schule nicht immer leicht. Unterwegs haben wir gelernt, unsere Stärken zu erkennen und darauf aufzubauen. Dieses Selbstvertrauen trägt uns bis heute, und genau das geben wir Ihrem Kind weiter.",
  teamLabel: "Unser Team",
  team: [
    {
      name: "Diego Muñiz Baez",
      role: "Founder, B.Sc. in Betriebswirtschaftslehre",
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

// Shape of each section, shared with the texts for Lehrbetriebe
export type Hero = typeof hero;
export type Reviews = typeof reviews;
export type Approach = typeof approach;
export type Story = typeof story;
export type Foundation = typeof foundation;
export type About = typeof about;
