import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AudienceOffers } from "@/components/audience/offers";
import { AudienceApproach } from "@/components/audience/approach";
import { lehrstart, proof } from "@/content/lehrbetriebe";
import { offers } from "@/content/lehrbetriebe-angebote";
import {
  lehrbetriebeHref,
  lehrbetriebePages,
} from "@/content/lehrbetriebe-seiten";

const page = lehrbetriebePages.pages[1];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: lehrbetriebeHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={lehrbetriebePages} proof={proof} slug={page.slug}>
      <AudienceOffers offers={offers} />
      <AudienceApproach id="lehrstart" approach={lehrstart} />
    </AudienceSubpage>
  );
}
