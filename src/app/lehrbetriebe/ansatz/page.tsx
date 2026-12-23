import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AudienceFoundation } from "@/components/audience/foundation";
import { foundation, proof } from "@/content/lehrbetriebe";
import {
  lehrbetriebeHref,
  lehrbetriebePages,
} from "@/content/lehrbetriebe-seiten";

const page = lehrbetriebePages.pages[2];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: lehrbetriebeHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={lehrbetriebePages} proof={proof} slug={page.slug}>
      <AudienceFoundation foundation={foundation} />
    </AudienceSubpage>
  );
}
