"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { ScrollRow } from "@/components/ui/scroll-row";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";
import type { PromiseTexts } from "@/content/promise";
import { cn } from "@/lib/utils";

// Before and after, for one of two people (child or parents, apprentices or company)
export function PromiseSwitch({ promise }: { promise: PromiseTexts }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-5xl">
      <SegmentedTabs
        label={promise.switchLabel}
        items={promise.views.map((view) => view.label)}
        active={active}
        onChange={setActive}
        idPrefix="promise"
        panelId="promise-panel"
      />
      <div
        role="tabpanel"
        id="promise-panel"
        aria-labelledby={`promise-tab-${active}`}
        className="grid grid-cols-1 md:rounded-lg md:bg-bg md:p-space-4 lg:p-space-5"
      >
        {/* Both views lie on top of each other, so the card keeps its height.
            On phones each change is a card to swipe, from 768px a list. */}
        {promise.views.map((view, index) => (
          <ScrollRow
            key={view.label}
            mobileOnly
            label={view.label}
            previousLabel={promise.previous}
            nextLabel={promise.next}
            listClassName="md:flex-col md:gap-0 md:divide-y md:divide-muted/30"
            className={cn(
              "col-start-1 row-start-1 min-w-0 transition-opacity duration-200 motion-reduce:transition-none",
              index === active ? "opacity-100" : "invisible opacity-0",
            )}
          >
            {view.changes.map((change) => (
              <li
                key={change.after}
                className="relative grid shrink-0 basis-[85%] snap-start content-start gap-space-2 rounded-lg bg-bg p-space-4 md:basis-auto md:grid-cols-[2fr_auto_3fr] md:items-center md:gap-space-4 md:rounded-none md:bg-transparent md:px-0 md:py-space-3 md:first:pt-0 md:last:pb-0"
              >
                <p className="text-body text-muted">
                  <span className="sr-only">{promise.before}: </span>
                  {change.before}
                </p>
                <Icon
                  icon={ArrowRight}
                  size={20}
                  className="hidden text-primary md:block"
                />
                <p className="flex items-start gap-space-2 text-body font-bold text-text md:text-body-lg">
                  <span className="mt-space-1 flex size-space-4 shrink-0 items-center justify-center rounded-pill bg-success text-on-primary">
                    <Icon icon={Check} size={20} />
                  </span>
                  <span>
                    <span className="sr-only">{promise.after}: </span>
                    {change.after}
                  </span>
                </p>
              </li>
            ))}
          </ScrollRow>
        ))}
      </div>
    </div>
  );
}
