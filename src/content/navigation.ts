import { familienPages, type AudiencePages } from "@/content/familien-seiten";
import { lehrbetriebePages } from "@/content/lehrbetriebe-seiten";

// Words of the header and the menu that are the same everywhere
export const navigation = {
  home: "Skills4Life Startseite",
  menuLabel: "Hauptmenü",
  openMenu: "Menü öffnen",
  whatsapp: {
    label: "WhatsApp",
    /** For screen readers and the tooltip */
    long: "Auf WhatsApp schreiben",
  },
};

/** All audiences, in the order of the entry page and the footer */
export const audiences: AudiencePages[] = [familienPages, lehrbetriebePages];

/** The audience a page belongs to. Shared pages (Impressum) count as Familien. */
export function audienceOf(pathname: string): AudiencePages {
  return (
    audiences.find(
      ({ parent }) =>
        pathname === parent.href || pathname.startsWith(`${parent.href}/`),
    ) ?? familienPages
  );
}

/** Menu of an audience: its short main page, then the pages with the details */
export function menuOf({ parent, pages }: AudiencePages) {
  return [
    parent,
    ...pages.map(({ slug, label }) => ({
      href: `${parent.href}/${slug}`,
      label,
    })),
  ];
}
