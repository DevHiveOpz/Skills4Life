import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import { ScrollRow } from "@/components/ui/scroll-row";
import type { Approach } from "@/content/familien";

export function AudienceApproach({
  approach,
  id = "ablauf",
}: {
  approach: Approach;
  id?: string;
}) {
  return (
    <Section id={id}>
      <div className="mx-auto mb-space-5 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {approach.overline}
        </p>
        <h2 className="text-h2 text-text">{approach.headline}</h2>
      </div>

      <ScrollRow
        mobileOnly
        ordered
        label={approach.rowLabel}
        previousLabel={approach.previous}
        nextLabel={approach.next}
        className="mx-auto max-w-5xl"
        listClassName="md:grid md:grid-cols-3"
      >
        {approach.steps.map((step, index) => (
          <li key={step.title} className="shrink-0 basis-[85%] snap-start">
            <Card
              variant="brand"
              className="h-full flex-row items-start md:flex-col"
            >
              <span
                aria-hidden="true"
                className="flex size-step shrink-0 items-center justify-center rounded-pill bg-bg font-bold text-text"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="mb-space-2 text-h3 text-text">{step.title}</h3>
                <p className="text-body text-muted">{step.text}</p>
              </div>
            </Card>
          </li>
        ))}
      </ScrollRow>

      <p className="mt-space-5 text-center text-h3 text-primary">
        {approach.closing}
      </p>
    </Section>
  );
}
