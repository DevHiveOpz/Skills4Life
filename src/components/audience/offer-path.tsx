"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  Compass,
  Footprints,
  GraduationCap,
  MessagesSquare,
  School,
  type LucideIcon,
} from "lucide-react";
import { OfferLink } from "@/components/audience/offer-link";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import type { OfferIcon, Offers } from "@/content/skills-tuning";
import { tabAfterKey } from "@/lib/tab-keys";
import { cn } from "@/lib/utils";

const icons: Record<OfferIcon, LucideIcon> = {
  school: School,
  compass: Compass,
  graduation: GraduationCap,
  award: Award,
  start: Footprints,
  talk: MessagesSquare,
};

// Three or four stations: the columns, where the path begins and ends (the
// middle of the first and last column), and its length up to each station
const layouts = {
  3: {
    columns: "grid-cols-3",
    path: "inset-x-1/6",
    fill: ["w-0", "w-1/2", "w-full"],
  },
  4: {
    columns: "grid-cols-4",
    path: "inset-x-1/8",
    fill: ["w-0", "w-1/3", "w-2/3", "w-full"],
  },
};

// The offers as stations on a path. Tap a station or swipe the card:
// both stay in step, and only one offer is visible at a time.
export function OfferPath({ offers }: { offers: Offers }) {
  const layout = layouts[offers.items.length === 3 ? 3 : 4];
  const trackRef = useRef<HTMLDivElement>(null);
  const stationRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // Where a tap is heading, so passing the cards in between changes nothing
  const targetRef = useRef<number | null>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  function activate(index: number) {
    activeRef.current = index;
    setActive(index);
  }

  function scrollToCard(index: number, behavior: ScrollBehavior) {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !card || !first) return;
    track.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior });
  }

  function show(index: number) {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    targetRef.current = index;
    activate(index);
    scrollToCard(index, reduce ? "auto" : "smooth");
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const step = track.scrollWidth / offers.items.length;
    const nearest = Math.min(
      offers.items.length - 1,
      Math.round(track.scrollLeft / step),
    );
    if (targetRef.current !== null) {
      if (nearest === targetRef.current) targetRef.current = null;
      return;
    }
    if (nearest !== activeRef.current) activate(nearest);
  }

  // Keep the chosen card in place when the phone is turned
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() =>
      scrollToCard(activeRef.current, "auto"),
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const last = offers.items.length - 1;

  return (
    <div>
      <div className="relative mx-auto mb-space-5 max-w-3xl">
        {/* The path behind the stations, filled up to the chosen one */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute top-[calc(var(--size-touch)/2)] h-0.5 -translate-y-1/2 bg-surface-muted",
            layout.path,
          )}
        >
          <div
            className={cn(
              "h-full bg-primary transition-[width] duration-200 motion-reduce:transition-none",
              layout.fill[active],
            )}
          />
        </div>

        <div
          role="tablist"
          aria-label={offers.headline}
          className={cn("relative grid", layout.columns)}
        >
          {offers.items.map((offer, index) => {
            const selected = index === active;
            return (
              <button
                key={offer.name}
                ref={(element) => {
                  stationRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`offer-tab-${index}`}
                aria-controls={`offer-panel-${index}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => show(index)}
                onKeyDown={(event) => {
                  const next = tabAfterKey(event.key, index, last + 1);
                  if (next === undefined) return;
                  event.preventDefault();
                  show(next);
                  stationRefs.current[next]?.focus({ preventScroll: true });
                }}
                className="group flex cursor-pointer flex-col items-center gap-space-2 rounded-md text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span
                  className={cn(
                    "flex size-touch items-center justify-center rounded-pill border-2 transition-colors duration-200",
                    index <= active ? "border-primary" : "border-surface-muted",
                    selected
                      ? "bg-primary text-on-primary"
                      : "bg-surface text-primary group-hover:bg-bg",
                  )}
                >
                  <Icon icon={icons[offer.icon]} />
                </span>
                <span>
                  <span
                    className={cn(
                      "block text-body text-text",
                      selected ? "font-bold" : "font-normal",
                    )}
                  >
                    {offer.station}
                  </span>
                  <span className="hidden text-small text-muted md:block">
                    {offer.stationHint}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={() => (targetRef.current = null)}
        onWheel={() => (targetRef.current = null)}
        className="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-space-3 overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
      >
        {offers.items.map((offer, index) => (
          <Card
            key={offer.name}
            variant="brand"
            role="tabpanel"
            id={`offer-panel-${index}`}
            aria-labelledby={`offer-tab-${index}`}
            inert={index !== active}
            className="w-full shrink-0 snap-center justify-between gap-space-3 bg-bg lg:grid lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-space-6 lg:p-space-6"
          >
            <div className="flex flex-col gap-space-2 lg:gap-space-3">
              <p className="text-body font-bold text-primary">{offer.name}</p>
              <h3 className="text-h3 text-text lg:text-h2">{offer.result}</h3>
              <p className="text-body text-muted lg:text-body-lg">
                {offer.how}
              </p>
            </div>
            <div className="flex flex-col gap-space-3 lg:gap-space-4">
              <dl className="grid gap-space-3 rounded-lg bg-surface p-space-3 text-body lg:p-space-4">
                <div>
                  <dt className="text-small text-muted">{offers.forLabel}</dt>
                  <dd className="font-bold text-text">{offer.audience}</dd>
                </div>
                <div>
                  <dt className="text-small text-muted">{offers.startLabel}</dt>
                  <dd className="font-bold text-text">{offer.start}</dd>
                </div>
              </dl>
              <OfferLink
                offer={offer.name}
                href={offers.href}
                label={offers.cta}
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
