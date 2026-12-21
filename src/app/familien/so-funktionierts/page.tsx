import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FamilienSubpage } from "@/components/familien/subpage";
import { FamilienApproach } from "@/components/familien/approach";
import { FamilienStory } from "@/components/familien/story";
import { familienHref, familienPages } from "@/content/familien-seiten";

const page = familienPages.pages[0];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: familienHref(page.slug),
});

export default function Page() {
  return (
    <FamilienSubpage slug={page.slug}>
      <FamilienApproach />
      <FamilienStory />
    </FamilienSubpage>
  );
}
