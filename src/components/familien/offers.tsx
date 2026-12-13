import { CalendarDays } from "lucide-react";
import { OfferPath } from "@/components/familien/offer-path";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/ui/icon";
import { offers, seasonalNote } from "@/content/skills-tuning";
import { TIME_ZONE } from "@/lib/zurich-time";

function currentMonth() {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      month: "numeric",
    }).format(new Date()),
  );
}

export function FamilienOffers() {
  const note = seasonalNote(currentMonth());

  return (
    <Section id="angebote" tone="surface">
      <div className="mx-auto mb-space-5 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {offers.overline}
        </p>
        <h2 className="mb-space-3 text-h2 text-text">{offers.headline}</h2>
        <p className="text-body-lg text-muted">{offers.lead}</p>
      </div>

      <OfferPath />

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
