import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AudienceFaq } from "@/components/audience/faq";
import { faq } from "@/content/lehrbetriebe-angebote";
import {
  lehrbetriebeHref,
  lehrbetriebePages,
} from "@/content/lehrbetriebe-seiten";
import { proof } from "@/content/lehrbetriebe";

const page = lehrbetriebePages.pages[4];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: lehrbetriebeHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={lehrbetriebePages} proof={proof} slug={page.slug}>
      <AudienceFaq faq={faq} />
    </AudienceSubpage>
  );
}
