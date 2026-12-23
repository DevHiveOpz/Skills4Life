import { Ear, HeartHandshake, MessagesSquare } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/ui/icon";
import { ScrollRow } from "@/components/ui/scroll-row";
import type { EyeLevel } from "@/content/promise";

const icons = [HeartHandshake, Ear, MessagesSquare];

// Why adults and young people talk past each other, and how we speak with them
export function AudienceEyeLevel({ eyeLevel }: { eyeLevel: EyeLevel }) {
  return (
    <Section id="augenhoehe" tone="primary">
      <div className="grid grid-cols-1 gap-space-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-space-3 text-overline uppercase">
            {eyeLevel.overline}
          </p>
          <h2 className="mb-space-4 text-h2">
            {eyeLevel.headline.map((sentence) => (
              <span key={sentence} className="block">
                {sentence}{" "}
              </span>
            ))}
          </h2>
          <p className="mb-space-4 max-w-[65ch] text-body-lg">
            {eyeLevel.lead}
          </p>
          <p className="max-w-[65ch] text-body-lg font-bold">
            {eyeLevel.image}
          </p>
          {eyeLevel.source && (
            <p className="mt-space-4 text-small">{eyeLevel.source}</p>
          )}
        </div>
        <ScrollRow
          mobileOnly
          label={eyeLevel.rowLabel}
          previousLabel={eyeLevel.previous}
          nextLabel={eyeLevel.next}
          listClassName="md:flex-col"
        >
          {eyeLevel.points.map((point, index) => (
            <li
              key={point.title}
              className="flex shrink-0 basis-[85%] snap-start gap-space-3 rounded-lg border border-on-primary/30 p-space-4 md:basis-auto md:rounded-none md:border-0 md:p-0"
            >
              <span className="flex size-touch shrink-0 items-center justify-center rounded-pill border border-on-primary">
                <Icon icon={icons[index]} />
              </span>
              <div>
                <h3 className="mb-space-1 text-h3">{point.title}</h3>
                <p className="text-body">{point.text}</p>
              </div>
            </li>
          ))}
        </ScrollRow>
      </div>
    </Section>
  );
}
