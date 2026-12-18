import { Ear, HeartHandshake, MessagesSquare } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/ui/icon";
import { eyeLevel } from "@/content/promise";

const icons = [HeartHandshake, Ear, MessagesSquare];

// Why parents and children talk past each other, and how we speak with children
export function FamilienEyeLevel() {
  return (
    <Section id="augenhoehe" tone="primary">
      <div className="grid gap-space-6 lg:grid-cols-2 lg:items-center">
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
        </div>
        <ul className="flex flex-col gap-space-4">
          {eyeLevel.points.map((point, index) => (
            <li key={point.title} className="flex gap-space-3">
              <span className="flex size-touch shrink-0 items-center justify-center rounded-pill border border-on-primary">
                <Icon icon={icons[index]} />
              </span>
              <div>
                <h3 className="mb-space-1 text-h3">{point.title}</h3>
                <p className="text-body">{point.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
