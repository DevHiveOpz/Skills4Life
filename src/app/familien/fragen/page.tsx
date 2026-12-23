import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AudienceFaq } from "@/components/audience/faq";
import { faq } from "@/content/skills-tuning";
import { familienHref, familienPages } from "@/content/familien-seiten";
import { proof } from "@/content/proof";

const page = familienPages.pages[4];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: familienHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={familienPages} proof={proof} slug={page.slug}>
      <AudienceFaq faq={faq} />
    </AudienceSubpage>
  );
}
