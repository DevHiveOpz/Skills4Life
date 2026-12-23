import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AssessmentSection } from "@/components/sections/assessment";

import { familienHref, familienPages } from "@/content/familien-seiten";
import { proof } from "@/content/proof";

const page = familienPages.check;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: familienHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={familienPages} proof={proof} slug={page.slug}>
      <AssessmentSection />
    </AudienceSubpage>
  );
}
