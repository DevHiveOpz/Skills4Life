import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { packages } from "@/content/skills-tuning";
import { cn } from "@/lib/utils";

export function FamilienPackages() {
  return (
    <Section id="pakete">
      <div className="mx-auto mb-space-6 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {packages.overline}
        </p>
        <h2 className="mb-space-4 text-h2 text-text">{packages.headline}</h2>
        <p className="text-body-lg text-muted">{packages.lead}</p>
      </div>

      <ul className="grid gap-space-4 lg:grid-cols-3">
        {packages.items.map((item) => (
          <li key={item.name}>
            <Card
              variant="brand"
              className={cn(
                "h-full",
                item.recommended && "border-2 border-primary",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-space-2">
                <h3 className="text-h3 text-text">{item.name}</h3>
                {item.recommended && (
                  <p className="rounded-pill bg-primary px-space-3 py-space-1 text-small font-semibold text-on-primary">
                    {packages.recommended}
                  </p>
                )}
              </div>
              <p className="text-body text-muted">{item.summary}</p>
              <div>
                {item.includes && (
                  <p className="mb-space-2 text-body font-bold text-text">
                    {item.includes}
                  </p>
                )}
                <ul className="flex flex-col gap-space-2">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-space-2 text-body text-text"
                    >
                      <Icon
                        icon={Check}
                        size={20}
                        className="mt-space-1 text-primary"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-space-6 text-center">
        <Button
          asChild
          variant="primary"
          className="px-space-4 whitespace-normal sm:px-space-5"
        >
          <Link href={packages.cta.href}>
            <span>{packages.cta.label}</span>
            <Icon icon={ArrowRight} size={20} />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
