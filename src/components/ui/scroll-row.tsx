"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type ScrollRowProps = {
  /** Name of the row for screen readers, e.g. "Team von Skills4Life" */
  label: string;
  previousLabel: string;
  nextLabel: string;
  children: React.ReactNode;
  className?: string;
  /** Slide only on phones; from 768px the cards stand side by side or stacked */
  mobileOnly?: boolean;
  /** Layout of the list from 768px when mobileOnly is set, e.g. "md:grid-cols-3 md:grid" */
  listClassName?: string;
  /** Numbered steps: renders an <ol> instead of a <ul> */
  ordered?: boolean;
};

// A row of cards that slides sideways: swipe on phones, arrow buttons or
// keyboard (arrow keys inside the row) on larger screens. Children should be
// <li> elements. Small dots below show on phones which card is in view.
export function ScrollRow({
  label,
  previousLabel,
  nextLabel,
  children,
  className,
  mobileOnly = false,
  listClassName,
  ordered = false,
}: ScrollRowProps) {
  const listRef = useRef<HTMLOListElement & HTMLUListElement>(null);
  const List = ordered ? "ol" : "ul";
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoOn, setCanGoOn] = useState(true);
  const [scrollable, setScrollable] = useState(true);
  const [current, setCurrent] = useState(0);
  const count = Children.count(children);

  const update = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const card = list.querySelector("li");
    const step = card ? card.getBoundingClientRect().width : list.clientWidth;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
    setCanGoBack(list.scrollLeft > 1);
    setCanGoOn(!atEnd);
    setScrollable(list.scrollWidth > list.clientWidth + 1);
    setCurrent(
      atEnd ? count - 1 : Math.round(list.scrollLeft / Math.max(step, 1)),
    );
  }, [count]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    update();
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      list.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  function slide(direction: 1 | -1) {
    const list = listRef.current;
    if (!list) return;
    const card = list.querySelector("li");
    const step = card ? card.getBoundingClientRect().width : list.clientWidth;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    list.scrollBy({
      left: direction * step,
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <div className={cn("flex flex-col gap-space-4", className)}>
      <List
        ref={listRef}
        aria-label={label}
        tabIndex={scrollable ? 0 : -1}
        className={cn(
          "-mx-space-3 flex snap-x snap-mandatory gap-space-4 overflow-x-auto scroll-px-space-3 px-space-3 pb-space-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:mx-0 md:scroll-px-0 md:px-0",
          mobileOnly && "md:snap-none md:overflow-visible md:pb-0",
          listClassName,
        )}
      >
        {children}
      </List>
      {count > 1 && (
        <div
          aria-hidden="true"
          className="flex justify-center gap-space-2 md:hidden"
        >
          {Array.from({ length: count }, (_, index) => (
            <span
              key={index}
              className={cn(
                "size-space-2 rounded-pill bg-current transition-opacity duration-200 motion-reduce:transition-none",
                index === current ? "opacity-100" : "opacity-30",
              )}
            />
          ))}
        </div>
      )}
      <div
        className={cn(
          "hidden justify-center gap-space-2 md:flex",
          mobileOnly && "md:hidden",
        )}
      >
        <Button
          variant="secondary"
          className="size-touch px-0"
          onClick={() => slide(-1)}
          disabled={!canGoBack}
          aria-label={previousLabel}
        >
          <Icon icon={ChevronLeft} size={24} />
        </Button>
        <Button
          variant="secondary"
          className="size-touch px-0"
          onClick={() => slide(1)}
          disabled={!canGoOn}
          aria-label={nextLabel}
        >
          <Icon icon={ChevronRight} size={24} />
        </Button>
      </div>
    </div>
  );
}
