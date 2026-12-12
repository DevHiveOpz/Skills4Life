import Image from "next/image";
import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import { foundation } from "@/content/familien";

export function FamilienFoundation() {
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
            <Card variant="brand" className="h-full gap-space-4 lg:flex-row">
              <Image
                src={person.image}
                alt={`Porträt von ${person.name}`}
                width={816}
                height={1020}
                sizes="(min-width: 1024px) 240px, (min-width: 768px) 45vw, 90vw"
                className="aspect-4/5 w-full self-start rounded-lg bg-surface-muted object-cover lg:w-2/5 lg:shrink-0"
              />
              <div>
                <h3 className="mb-space-2 text-h3 text-text">{person.name}</h3>
                <p className="text-body font-bold text-text">{person.role}</p>
                <p className="mb-space-3 text-small text-muted">
                  {person.degree}
                </p>
                <p className="text-body text-muted">{person.text}</p>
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
