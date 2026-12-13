import {
  Award,
  CalendarDays,
  Compass,
  GraduationCap,
  School,
  type LucideIcon,
} from "lucide-react";
import { OfferLink } from "@/components/familien/offer-link";
import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { offers, seasonalNote, type OfferName } from "@/content/skills-tuning";
import { TIME_ZONE } from "@/lib/zurich-time";

const icons: Record<OfferName, LucideIcon> = {
  "Skills Tuning Primar": School,
  "Skills Tuning Sek": Compass,
  "Skills Tuning Gymi": GraduationCap,
  "Skills Tuning Lehrabschluss": Award,
};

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
      <div className="mx-auto mb-space-6 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {offers.overline}
        </p>
        <h2 className="mb-space-4 text-h2 text-text">{offers.headline}</h2>
        <p className="text-body-lg text-muted">{offers.lead}</p>
      </div>

      {note && (
        <p className="mx-auto mb-space-5 flex max-w-[65ch] items-center justify-center gap-space-3 rounded-lg border border-border p-space-3 text-body text-text">
          <Icon icon={CalendarDays} className="text-primary" />
          <span>{note}</span>
        </p>
      )}

      <ul className="grid gap-space-4 md:grid-cols-2">
        {offers.items.map((offer) => (
          <li key={offer.name}>
            <Card variant="brand" className="h-full bg-bg">
              <p className="flex items-center gap-space-2 text-body font-bold text-primary">
                <Icon icon={icons[offer.name]} />
                {offer.name}
              </p>
              <h3 className="text-h3 text-text">{offer.result}</h3>
              <p className="text-body text-muted">{offer.how}</p>
              <dl className="mt-auto flex flex-col gap-space-2 border-t border-muted/30 pt-space-3 text-body">
                <div>
                  <dt className="text-small text-muted">{offers.forLabel}</dt>
                  <dd className="font-semibold text-text">{offer.audience}</dd>
                </div>
                <div>
                  <dt className="text-small text-muted">{offers.startLabel}</dt>
                  <dd className="font-semibold text-text">{offer.start}</dd>
                </div>
              </dl>
              <OfferLink offer={offer.name} />
            </Card>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-space-5 max-w-[65ch] text-center text-body text-muted">
        <strong className="font-bold text-text">
          {offers.otherwise.question}
        </strong>{" "}
        {offers.otherwise.answer}
      </p>
    </Section>
  );
}
