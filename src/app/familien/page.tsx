import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FamilienHero } from "@/components/familien/hero";
import { FamilienReviewsStrip } from "@/components/familien/reviews-strip";
import { FamilienEyeLevel } from "@/components/familien/eye-level";
import { FamilienPromise } from "@/components/familien/promise";
import { FamilienExplore } from "@/components/familien/explore";
import { LegacyAnchors } from "@/components/familien/legacy-anchors";
import { ProofBar } from "@/components/familien/proof-bar";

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
      <FamilienHero />
      <FamilienReviewsStrip />
      <FamilienEyeLevel />
      <FamilienPromise />
      <FamilienExplore />
      <ProofBar />
      <LegacyAnchors />
    </>
  );
}
