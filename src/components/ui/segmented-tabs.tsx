"use client";

import { useRef } from "react";
import { tabAfterKey } from "@/lib/tab-keys";
import { cn } from "@/lib/utils";

const layouts = {
  2: { columns: "grid-cols-2", thumb: "w-1/2" },
  3: { columns: "grid-cols-3", thumb: "w-1/3" },
};

const thumbPosition = [
  "translate-x-0",
  "translate-x-full",
  "translate-x-[200%]",
];

type SegmentedTabsProps = {
  /** Name of the switch for screen readers */
  label: string;
  /** Two or three short labels */
  items: string[];
  active: number;
  onChange: (index: number) => void;
  /** Tabs get the ids "<idPrefix>-tab-0", "<idPrefix>-tab-1" ... */
  idPrefix: string;
  /** The panel below that all tabs change */
  panelId: string;
};

// A switch with a sliding marker, for two or three views of one card
export function SegmentedTabs({
  label,
  items,
  active,
  onChange,
  idPrefix,
  panelId,
}: SegmentedTabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const layout = layouts[items.length === 2 ? 2 : 3];

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        "relative mx-auto mb-space-4 grid max-w-md rounded-pill bg-surface-muted p-space-1",
        layout.columns,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-space-1"
      >
        <span
          className={cn(
            "block h-full rounded-pill bg-primary transition-transform duration-200 motion-reduce:transition-none",
            layout.thumb,
            thumbPosition[active],
          )}
        />
      </span>
      {items.map((item, index) => {
        const selected = index === active;
        return (
          <button
            key={item}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${index}`}
            aria-controls={panelId}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(index)}
            onKeyDown={(event) => {
              const next = tabAfterKey(event.key, index, items.length);
              if (next === undefined) return;
              event.preventDefault();
              onChange(next);
              tabRefs.current[next]?.focus({ preventScroll: true });
            }}
            className={cn(
              "relative min-h-touch cursor-pointer rounded-pill text-body font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              selected ? "text-on-primary" : "text-text",
            )}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
