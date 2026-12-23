import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AudienceAbout } from "@/components/audience/about";
import { AudienceReviewsSpotlight } from "@/components/audience/reviews-spotlight";
import { about, reviews } from "@/content/familien";
import { familienHref, familienPages } from "@/content/familien-seiten";
import { proof } from "@/content/proof";

const page = familienPages.pages[3];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: familienHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={familienPages} proof={proof} slug={page.slug}>
      <AudienceAbout about={about} />
      <AudienceReviewsSpotlight reviews={reviews} />
    </AudienceSubpage>
  );
}
