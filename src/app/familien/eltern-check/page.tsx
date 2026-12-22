import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FamilienSubpage } from "@/components/familien/subpage";
import { AssessmentSection } from "@/components/sections/assessment";
import { familienHref, familienPages } from "@/content/familien-seiten";

const page = familienPages.check;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: familienHref(page.slug),
});

export default function Page() {
  return (
    <FamilienSubpage slug={page.slug}>
      <AssessmentSection />
    </FamilienSubpage>
  );
}
