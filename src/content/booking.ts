import { lehreOfferNames } from "@/content/lehrbetriebe-angebote";
import { offerNames } from "@/content/skills-tuning";

/** Which first call is booked, decides the calendar entry and the e-mail */
export type BookingKind = "erstgespraech" | "check";

// Texts for the booking of the first call
export const booking = {
  kind: "erstgespraech" as BookingKind,
  offerNames,
  overline: "Jetzt starten",
  headline: "Buchen Sie Ihr kostenloses Erstgespräch.",
  lead: "",
  benefits: {
    duration: {
      title: "Rund 90 Minuten",
      text: "Kostenlos, mit Ihnen und Ihrem Kind",
    },
    place: { title: "Online oder vor Ort", text: "So, wie es für Sie passt" },
    open: { title: "Unverbindlich", text: "Sie entscheiden danach in Ruhe" },
    private: { title: "Vertraulich", text: "Ihre Daten sind sicher" },
  },
  agenda: {
    title: "Das nehmen Sie aus dem Gespräch mit",
    items: [
      "Ein klares Bild, wo Ihr Kind gerade steht",
      "Eine ehrliche Antwort, ob wir die Richtigen sind",
      "Ablauf, Dauer und Preis, ohne Überraschungen",
      "Antworten auf alle Ihre Fragen",
    ],
  },
  form: {
    pickDate: "Wählen Sie ein Datum",
    pickDateFirst: "Wählen Sie zuerst ein Datum",
    noSlots: "An diesem Tag ist nichts mehr frei.",
    otherDate: "Bitte wählen Sie ein anderes Datum.",
    contact: "Ihre Kontaktdaten",
    /** Only companies are asked for their name */
    company: "",
    namePlaceholder: "z. B. Sandra Muster",
    emailPlaceholder: "name@beispiel.ch",
    offer: "Um welchen Schritt geht es? (optional)",
    offerOpen: "Weiss ich noch nicht",
    message: "Nachricht (optional)",
    messagePlaceholder: "Gibt es etwas, das wir vorab wissen sollten?",
    submit: "Erstgespräch buchen",
    submitting: "Wird gebucht …",
  },
  errors: {
    slots:
      "Die freien Zeiten konnten nicht geladen werden. Bitte versuchen Sie es später nochmals oder rufen Sie uns an.",
    required: "Bitte füllen Sie alle Pflichtfelder aus.",
    booking:
      "Die Buchung hat nicht geklappt. Bitte versuchen Sie es nochmals oder rufen Sie uns an: 078 405 38 30.",
  },
  success: {
    title: "Ihr Termin ist gebucht",
    before: "Wir haben Ihnen eine Bestätigung an",
    after:
      "gesendet. Wir freuen uns auf das Gespräch mit Ihnen und Ihrem Kind.",
    phone: "Bei Fragen erreichen Sie uns unter +41 78 405 38 30.",
  },
  phone: "Oder rufen Sie uns direkt an: +41 78 405 38 30",
};

export type Booking = typeof booking;

// The free check for companies: what have dissolved contracts cost them?
export const checkBooking: Booking = {
  ...booking,
  kind: "check",
  offerNames: lehreOfferNames,
  overline: "Kostenlos und unverbindlich",
  headline: "Kennen Sie die Kosten Ihrer Lehrabbrüche.",
  lead: "Wir rechnen mit Ihnen aus, was die Lehrvertragsauflösungen der letzten drei Jahre Ihren Betrieb gekostet haben. Grundlage sind Zahlen der Eidgenössischen Hochschule für Berufsbildung.",
  benefits: {
    ...booking.benefits,
    duration: {
      title: "45 Minuten",
      text: "Kostenlos, im persönlichen Gespräch",
    },
  },
  agenda: {
    title: "Das nehmen Sie aus dem Check mit",
    items: [
      "Ihre eigene Zahl in Franken",
      "Ein Bild, wo Ihre Lernenden Unterstützung brauchen",
      "Eine ehrliche Antwort, ob wir die Richtigen sind",
      "Antworten auf alle Ihre Fragen",
    ],
  },
  form: {
    ...booking.form,
    company: "Lehrbetrieb",
    offer: "Welches Angebot interessiert Sie? (optional)",
    messagePlaceholder: "z. B. wie viele Lernende Sie haben",
    submit: "Check buchen",
  },
  success: {
    ...booking.success,
    after: "gesendet. Wir freuen uns auf das Gespräch mit Ihnen.",
  },
};

type Appointment = {
  /** In front of the name in our calendar */
  summary: string;
  title: string;
  /** Shorter than the free slot, which is made for the first call */
  minutes?: number;
  subject: string;
  intro: string;
};

/** Calendar entry and confirmation e-mail */
export const appointments: Record<BookingKind, Appointment> = {
  erstgespraech: {
    summary: "Erstgespräch",
    title: "Kostenloses Erstgespräch",
    subject: "Ihr Erstgespräch bei Skills4Life ist bestätigt",
    intro:
      "Ihr kostenloses Erstgespräch ist gebucht. Es dauert rund 90 Minuten. Am schönsten ist es, wenn Ihr Kind dabei ist.",
  },
  check: {
    summary: "Check Lehrbetrieb",
    title: "Kostenloser Check der Auflösungen",
    minutes: 45,
    subject: "Ihr Check bei Skills4Life ist bestätigt",
    intro:
      "Ihr kostenloser Check der Auflösungen ist gebucht. Er dauert 45 Minuten. Hilfreich ist, wenn Sie wissen, wie viele Lehrverträge in den letzten drei Jahren aufgelöst wurden.",
  },
};
