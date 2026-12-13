import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FamilienHero } from "@/components/familien/hero";
import { FamilienReviewsStrip } from "@/components/familien/reviews-strip";
import { FamilienReviewsSpotlight } from "@/components/familien/reviews-spotlight";
import { FamilienRecognition } from "@/components/familien/recognition";
import { FamilienApproach } from "@/components/familien/approach";
import { FamilienOffers } from "@/components/familien/offers";
import { FamilienPackages } from "@/components/familien/packages";
import { FamilienStory } from "@/components/familien/story";
import { FamilienFoundation } from "@/components/familien/foundation";
import { FamilienAbout } from "@/components/familien/about";
import { FamilienFaq } from "@/components/familien/faq";
import { AssessmentSection } from "@/components/sections/assessment";
import { BookingSection } from "@/components/sections/booking";

// Once a day, because the note above the offers depends on the season
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "Skills Tuning für Familien | Primar, Sek, Gymi, Lehre",
  description:
    "Wir finden die Stärken Ihres Kindes und bauen darauf auf: vor Sek, Gymi, Prüfung oder Lehrabschluss. Persönliche Begleitung in Zürich und online.",
  path: "/familien",
});

export default function FamilienPage() {
  return (
    <>
      <FamilienHero />
      <FamilienReviewsStrip />
      <FamilienRecognition />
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
    </>
  );
}
