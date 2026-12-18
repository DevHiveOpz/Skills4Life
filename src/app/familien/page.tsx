import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FamilienHero } from "@/components/familien/hero";
import { FamilienReviewsStrip } from "@/components/familien/reviews-strip";
import { FamilienReviewsSpotlight } from "@/components/familien/reviews-spotlight";
import { FamilienRecognition } from "@/components/familien/recognition";
import { FamilienEyeLevel } from "@/components/familien/eye-level";
import { FamilienPromise } from "@/components/familien/promise";
import { FamilienApproach } from "@/components/familien/approach";
import { FamilienOffers } from "@/components/familien/offers";
import { FamilienPackages } from "@/components/familien/packages";
import { FamilienStory } from "@/components/familien/story";
import { FamilienFoundation } from "@/components/familien/foundation";
import { FamilienAbout } from "@/components/familien/about";
import { FamilienFaq } from "@/components/familien/faq";
import { ProofBar } from "@/components/familien/proof-bar";
import { AssessmentSection } from "@/components/sections/assessment";
import { BookingSection } from "@/components/sections/booking";

// Once a day, because the note above the offers depends on the season
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "Skills Tuning für Familien | Primar, Sek, Gymi, Lehre",
  description:
    "Damit Ihr Kind wieder an sich glaubt und gern lernt: Begleitung auf Augenhöhe vor Sek, Gymi, Prüfung oder Lehrabschluss. In Zürich und online.",
  path: "/familien",
});

export default function FamilienPage() {
  return (
    <>
      <FamilienHero />
      <FamilienReviewsStrip />
      <FamilienRecognition />
      <FamilienEyeLevel />
      <FamilienPromise />
      <FamilienApproach />
      <FamilienOffers />
      <FamilienPackages />
      <FamilienStory />
      <FamilienFoundation />
      <FamilienAbout />
      <FamilienReviewsSpotlight />
      <FamilienFaq />
      <AssessmentSection />
      <BookingSection />
      <ProofBar />
    </>
  );
}
