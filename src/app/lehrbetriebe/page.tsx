import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceHero } from "@/components/audience/hero";
import { AudienceReviewsStrip } from "@/components/audience/reviews-strip";
import { AudienceEyeLevel } from "@/components/audience/eye-level";
import { AudiencePromise } from "@/components/audience/promise";
import { AudienceExplore } from "@/components/audience/explore";
import { ProofBar } from "@/components/audience/proof-bar";
import {
  eyeLevel,
  hero,
  promise,
  proof,
  reviews,
} from "@/content/lehrbetriebe";
import { lehrbetriebePages } from "@/content/lehrbetriebe-seiten";

export const metadata: Metadata = pageMetadata({
  title: "Skills Tuning für Lehrbetriebe | Lehrabbruch vorbeugen",
  description:
    "Ihre Lernenden gehen gestärkt durch die Lehre. Eine Vertrauensperson ausserhalb der Hierarchie, in Zürich und online.",
  path: "/lehrbetriebe",
});

// Same structure as /familien, with the texts for companies that train
// apprentices (lehrbetriebe.ts, lehrbetriebe-seiten.ts).
export default function LehrbetriebePage() {
  return (
    <>
      <AudienceHero hero={hero} />
      <AudienceReviewsStrip reviews={reviews} />
      <AudienceEyeLevel eyeLevel={eyeLevel} />
      <AudiencePromise promise={promise} cta={lehrbetriebePages.cta} />
      <AudienceExplore area={lehrbetriebePages} />
      <ProofBar proof={proof} />
    </>
  );
}
