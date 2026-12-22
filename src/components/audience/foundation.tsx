import Image from "next/image";
import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import type { Foundation } from "@/content/familien";

export function AudienceFoundation({ foundation }: { foundation: Foundation }) {
  return (
    <Section id="ansatz">
      <div className="mx-auto mb-space-6 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {foundation.overline}
        </p>
        <h2 className="mb-space-4 text-h2 text-text">{foundation.headline}</h2>
        <p className="text-body-lg text-muted">{foundation.lead}</p>
      </div>

      <ul className="grid gap-space-4 md:grid-cols-2">
        {foundation.people.map((person) => (
          <li key={person.name}>
            <Card
              variant="brand"
              className="grid h-full grid-cols-[1fr_2fr] items-center gap-space-3 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-space-4"
            >
              <Image
                src={person.image}
                alt={`Porträt von ${person.name}`}
                width={816}
                height={1020}
                sizes="(min-width: 1024px) 240px, 33vw"
                className="aspect-4/5 w-full rounded-lg bg-surface-muted object-cover lg:row-span-2"
              />
              <div>
                <h3 className="mb-space-2 text-h3 text-text">{person.name}</h3>
                <p className="text-body font-bold text-text">{person.role}</p>
                <p className="text-small text-muted">{person.degree}</p>
              </div>
              <div className="col-span-2 flex flex-col gap-space-2 self-start text-body text-muted lg:col-span-1">
                {person.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-space-5 max-w-[65ch] text-center text-small text-muted">
        {foundation.note}
      </p>
    </Section>
  );
}
