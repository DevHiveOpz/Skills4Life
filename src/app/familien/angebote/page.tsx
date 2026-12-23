import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AudienceOffers } from "@/components/audience/offers";
import { AudiencePackages } from "@/components/audience/packages";
import { familienHref, familienPages } from "@/content/familien-seiten";
import { proof } from "@/content/proof";
import { offers, seasonalNote } from "@/content/skills-tuning";
import { currentMonth } from "@/lib/zurich-time";

const page = familienPages.pages[1];

// Once a day, because the note above the offers depends on the season
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: familienHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={familienPages} proof={proof} slug={page.slug}>
      <AudienceOffers offers={offers} note={seasonalNote(currentMonth())} />
      <AudiencePackages />
    </AudienceSubpage>
  );
}
