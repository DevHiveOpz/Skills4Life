import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceHero } from "@/components/audience/hero";
import { AudienceReviewsStrip } from "@/components/audience/reviews-strip";
import { AudienceEyeLevel } from "@/components/audience/eye-level";
import { AudiencePromise } from "@/components/audience/promise";
import { AudienceExplore } from "@/components/audience/explore";
import { LegacyAnchors } from "@/components/audience/legacy-anchors";
import { ProofBar } from "@/components/audience/proof-bar";
import { hero, reviews } from "@/content/familien";
import { familienPages } from "@/content/familien-seiten";
import { eyeLevel, promise } from "@/content/promise";
import { proof } from "@/content/proof";

export const metadata: Metadata = pageMetadata({
  title: "Skills Tuning für Familien | Primar, Sek, Gymi, Lehre",
  description:
    "Ihr Kind geht mit Selbstvertrauen durch Primar, Sek, Gymi und Lehre. Persönliche Begleitung auf Augenhöhe, in Zürich und online.",
  path: "/familien",
});

// Short on purpose: what changes for the child, then the way to the details.
// Everything else has its own page below /familien (familien-seiten.ts).
export default function FamilienPage() {
  return (
    <>
      <AudienceHero hero={hero} />
      <AudienceReviewsStrip reviews={reviews} />
      <AudienceEyeLevel eyeLevel={eyeLevel} />
      <AudiencePromise promise={promise} cta={familienPages.cta} />
      <AudienceExplore area={familienPages} />
      <ProofBar proof={proof} />
      <LegacyAnchors />
    </>
  );
}
