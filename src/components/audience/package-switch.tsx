"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";
import { packages } from "@/content/skills-tuning";
import { cn } from "@/lib/utils";

// Every service with the first package that contains it
const services = packages.items.flatMap((item, level) =>
  item.features.map((feature) => ({ ...feature, level })),
);

const recommended = packages.items.findIndex((item) => item.recommended);

// One card for all three packages: the switch moves from Focus to Pro and the
// list shows what is added. Starts with the recommendation.
export function PackageSwitch() {
  const [active, setActive] = useState(recommended);

  return (
    <div className="mx-auto max-w-5xl">
      <SegmentedTabs
        label={packages.switchLabel}
        items={packages.items.map((item) => item.level)}
        active={active}
        onChange={setActive}
        idPrefix="package"
        panelId="package-panel"
      />

      <div
        role="tabpanel"
        id="package-panel"
        aria-labelledby={`package-tab-${active}`}
        className="grid overflow-hidden rounded-lg bg-surface lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr]"
      >
        <div className="bg-primary p-space-4 text-on-primary lg:p-space-6 lg:pb-space-3">
          {/* All three lie on top of each other, so the card keeps its height */}
          <div className="grid">
            {packages.items.map((item, index) => (
              <div
                key={item.name}
                className={cn(
                  "col-start-1 row-start-1 flex flex-col items-start gap-space-2 transition-opacity lg:gap-space-3 duration-200 motion-reduce:transition-none",
                  index === active ? "opacity-100" : "invisible opacity-0",
                )}
              >
                <h3 className="text-h3 lg:text-h2">{item.name}</h3>
                <p className="text-body lg:text-body-lg">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-space-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-space-6">
          <p className="mb-space-3 text-body font-bold text-text">
            {packages.contentLabel}
          </p>
          <ul className="flex flex-col gap-space-2">
            {services.map((service) => {
              const included = service.level <= active;
              return (
                <li
                  key={service.name}
                  className={cn(
                    "flex items-center gap-space-3 text-body transition-colors duration-200 motion-reduce:transition-none",
                    included ? "font-semibold text-text" : "text-muted",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-space-5 shrink-0 items-center justify-center rounded-pill transition-colors duration-200 motion-reduce:transition-none",
                      included ? "bg-primary text-on-primary" : "bg-bg",
                    )}
                  >
                    <Icon icon={included ? Check : Minus} size={20} />
                  </span>
                  <span>
                    <span className="block">{service.name}</span>
                    <span className="block text-small font-normal text-muted">
                      {service.benefit}
                    </span>
                    {!included && (
                      <span className="sr-only"> ({packages.notIncluded})</span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Below the list on phones, under the text on large screens */}
        <div className="flex items-end bg-primary p-space-4 lg:col-start-1 lg:row-start-2 lg:p-space-6 lg:pt-space-3">
          <Button
            asChild
            variant="onDark"
            className="w-full px-space-4 whitespace-normal lg:w-auto"
          >
            <Link href={packages.cta.href}>
              <span>{packages.cta.label}</span>
              <Icon icon={ArrowRight} size={20} />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
