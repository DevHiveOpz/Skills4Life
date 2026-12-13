"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { packages } from "@/content/skills-tuning";
import { tabAfterKey } from "@/lib/tab-keys";
import { cn } from "@/lib/utils";

const thumbPosition = [
  "translate-x-0",
  "translate-x-full",
  "translate-x-[200%]",
];

// Every service with the first package that contains it
const services = packages.items.flatMap((item, level) =>
  item.features.map((name) => ({ name, level })),
);

const recommended = packages.items.findIndex((item) => item.recommended);

// One card for all three packages: the switch moves from Focus to Pro and the
// list shows what is added. Starts with the recommendation.
export function PackageSwitch() {
  const [active, setActive] = useState(recommended);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <div className="mx-auto max-w-5xl">
      <div
        role="tablist"
        aria-label={packages.switchLabel}
        className="relative mx-auto mb-space-4 grid max-w-md grid-cols-3 rounded-pill bg-surface-muted p-space-1"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-space-1"
        >
          <span
            className={cn(
              "block h-full w-1/3 rounded-pill bg-primary transition-transform duration-200 motion-reduce:transition-none",
              thumbPosition[active],
            )}
          />
        </span>
        {packages.items.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.name}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`package-tab-${index}`}
              aria-controls="package-panel"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                const next = tabAfterKey(
                  event.key,
                  index,
                  packages.items.length,
                );
                if (next === undefined) return;
                event.preventDefault();
                setActive(next);
                tabRefs.current[next]?.focus({ preventScroll: true });
              }}
              className={cn(
                "relative min-h-touch cursor-pointer rounded-pill text-body font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                selected ? "text-on-primary" : "text-text",
              )}
            >
              {item.level}
            </button>
          );
        })}
      </div>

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
                    {service.name}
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
