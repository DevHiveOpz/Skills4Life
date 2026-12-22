import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FamilienSubpage } from "@/components/familien/subpage";
import { FamilienAbout } from "@/components/familien/about";
import { FamilienReviewsSpotlight } from "@/components/familien/reviews-spotlight";
import { familienHref, familienPages } from "@/content/familien-seiten";

const page = familienPages.pages[3];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: familienHref(page.slug),
});

export default function Page() {
  return (
    <FamilienSubpage slug={page.slug}>
      <FamilienAbout />
      <FamilienReviewsSpotlight />
    </FamilienSubpage>
  );
}
