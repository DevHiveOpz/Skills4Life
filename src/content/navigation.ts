import { checkHref, familienHref } from "@/content/familien-seiten";

// Menu and the button that stays visible on every page. The Familien page is
// short, the menu leads to its pages with the details.
export const navigation = {
  home: "Skills4Life Startseite",
  menuLabel: "Hauptmenü",
  items: [
    { href: "/familien", label: "Familien" },
    { href: familienHref("so-funktionierts"), label: "So funktioniert's" },
    { href: familienHref("angebote"), label: "Angebote" },
    { href: familienHref("ansatz"), label: "Unser Ansatz" },
    { href: familienHref("ueber-uns"), label: "Über uns" },
    { href: familienHref("fragen"), label: "Fragen" },
  ],
  cta: {
    href: checkHref,
    /** Phones */
    short: "Eltern-Check",
    /** Large screens */
    medium: "Kommt Ihre Hilfe an?",
    /** Menu on phones and entry page */
    long: "Kommt Ihre Hilfe bei Ihrem Kind an?",
  },
  openMenu: "Menü öffnen",
  whatsapp: {
    label: "WhatsApp",
    /** For screen readers and the tooltip */
    long: "Auf WhatsApp schreiben",
    /** First words in the message, the parent can change them */
    message: "Grüezi, ich habe eine Frage zu Skills Tuning.",
  },
};
