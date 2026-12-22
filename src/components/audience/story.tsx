import { Award, type LucideIcon } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import type { Story } from "@/content/familien";

export function AudienceStory({
  story,
  icon = Award,
}: {
  story: Story;
  icon?: LucideIcon;
}) {
  return (
    <Section id="geschichte" tone="surface">
      <div className="mx-auto mb-space-5 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {story.overline}
        </p>
        <h2 className="text-h2 text-text">{story.headline}</h2>
      </div>

      <div className="mx-auto grid max-w-5xl gap-space-3 md:grid-cols-2 md:gap-space-4">
        <Card variant="brand" className="bg-bg">
          <p className="text-small font-bold text-muted">
            {story.before.label}
          </p>
          <h3 className="text-h3 text-text">{story.before.title}</h3>
          <p className="text-body text-muted">{story.before.text}</p>
        </Card>
        <Card variant="brand" className="bg-primary text-on-primary">
          <p className="text-small font-bold">{story.turn.label}</p>
          <h3 className="text-h3">{story.turn.title}</h3>
          <p className="text-body">{story.turn.text}</p>
        </Card>
        <Card
          variant="brand"
          className="items-center border-2 border-primary text-center md:col-span-2 md:flex-row md:text-left"
        >
          <span className="flex size-space-7 shrink-0 items-center justify-center rounded-pill bg-bg text-primary">
            <Icon icon={icon} size={32} />
          </span>
          <div>
            <h3 className="mb-space-1 text-h3 text-text">
              {story.result.title}
            </h3>
            <p className="text-body text-muted">{story.result.text}</p>
          </div>
        </Card>
      </div>
    </Section>
  );
}
