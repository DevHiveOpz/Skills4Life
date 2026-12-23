import { CalendarDays } from "lucide-react";
import { OfferPath } from "@/components/audience/offer-path";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/ui/icon";
import type { Offers } from "@/content/skills-tuning";

export function AudienceOffers({
  offers,
  note,
}: {
  offers: Offers;
  /** Depends on the season */
  note?: string;
}) {
  return (
    <Section id="angebote" tone="surface">
      <div className="mx-auto mb-space-5 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {offers.overline}
        </p>
        <h2 className="mb-space-3 text-h2 text-text">{offers.headline}</h2>
        <p className="text-body-lg text-muted">{offers.lead}</p>
      </div>

      <OfferPath offers={offers} />

      <div className="mx-auto mt-space-5 flex max-w-[65ch] flex-col gap-space-3 text-center text-body">
        {note && (
          <p className="text-text">
            <Icon
              icon={CalendarDays}
              size={20}
              className="mr-space-2 inline-block align-text-bottom text-primary"
            />
            {note}
          </p>
        )}
        <p className="text-muted">
          <strong className="font-bold text-text">
            {offers.otherwise.question}
          </strong>{" "}
          {offers.otherwise.answer}
        </p>
      </div>
    </Section>
  );
}
