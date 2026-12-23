import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AudienceAbout } from "@/components/audience/about";
import { AudienceReviewsSpotlight } from "@/components/audience/reviews-spotlight";
import { about, reviews, proof } from "@/content/lehrbetriebe";
import {
  lehrbetriebeHref,
  lehrbetriebePages,
} from "@/content/lehrbetriebe-seiten";

const page = lehrbetriebePages.pages[3];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: lehrbetriebeHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={lehrbetriebePages} proof={proof} slug={page.slug}>
      <AudienceAbout about={about} />
      <AudienceReviewsSpotlight reviews={reviews} />
    </AudienceSubpage>
  );
}
