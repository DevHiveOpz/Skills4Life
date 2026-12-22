import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FamilienSubpage } from "@/components/familien/subpage";
import { FamilienFaq } from "@/components/familien/faq";
import { familienHref, familienPages } from "@/content/familien-seiten";

const page = familienPages.pages[4];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: familienHref(page.slug),
});

export default function Page() {
  return (
    <FamilienSubpage slug={page.slug}>
      <FamilienFaq />
    </FamilienSubpage>
  );
}
