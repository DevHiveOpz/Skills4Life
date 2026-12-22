import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AudienceSubpage } from "@/components/audience/subpage";
import { BookingSection } from "@/components/sections/booking";
import { checkBooking } from "@/content/booking";
import {
  lehrbetriebeHref,
  lehrbetriebePages,
} from "@/content/lehrbetriebe-seiten";
import { proof } from "@/content/lehrbetriebe";

const page = lehrbetriebePages.check;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: lehrbetriebeHref(page.slug),
});

export default function Page() {
  return (
    <AudienceSubpage area={lehrbetriebePages} proof={proof} slug={page.slug}>
      <BookingSection booking={checkBooking} />
    </AudienceSubpage>
  );
}
