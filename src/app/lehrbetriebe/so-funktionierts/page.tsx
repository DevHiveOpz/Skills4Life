import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { AudienceApproach } from "@/components/audience/approach";
import { AudienceStory } from "@/components/audience/story";
import { approach, story, proof } from "@/content/lehrbetriebe";
import {
  lehrbetriebeHref,
  lehrbetriebePages,
} from "@/content/lehrbetriebe-seiten";

const page = lehrbetriebePages.pages[0];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: lehrbetriebeHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={lehrbetriebePages} proof={proof} slug={page.slug}>
      <AudienceApproach approach={approach} />
      <AudienceStory story={story} icon={HeartHandshake} />
    </AudienceSubpage>
  );
}
