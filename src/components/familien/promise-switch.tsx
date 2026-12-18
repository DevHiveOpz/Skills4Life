"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";
import { promise } from "@/content/promise";
import { cn } from "@/lib/utils";

// Before and after, for the child or for the parents
export function PromiseSwitch() {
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
        className="grid rounded-lg bg-bg p-space-4 lg:p-space-5"
      >
        {/* Both views lie on top of each other, so the card keeps its height */}
        {promise.views.map((view, index) => (
          <ul
            key={view.label}
            className={cn(
              "col-start-1 row-start-1 flex flex-col divide-y divide-muted/30 transition-opacity duration-200 motion-reduce:transition-none",
              index === active ? "opacity-100" : "invisible opacity-0",
            )}
          >
            {view.changes.map((change) => (
              <li
                key={change.after}
                className="grid gap-space-2 py-space-3 first:pt-0 last:pb-0 md:grid-cols-[2fr_auto_3fr] md:items-center md:gap-space-4"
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
          </ul>
        ))}
      </div>
    </div>
  );
}
