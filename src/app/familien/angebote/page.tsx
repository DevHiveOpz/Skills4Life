import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FamilienSubpage } from "@/components/familien/subpage";
import { FamilienOffers } from "@/components/familien/offers";
import { FamilienPackages } from "@/components/familien/packages";
import { familienHref, familienPages } from "@/content/familien-seiten";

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
    <FamilienSubpage slug={page.slug}>
      <FamilienOffers />
      <FamilienPackages />
    </FamilienSubpage>
  );
}
