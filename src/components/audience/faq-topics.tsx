"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import type { Faq } from "@/content/skills-tuning";
import { tabAfterKey } from "@/lib/tab-keys";
import { cn } from "@/lib/utils";

// Questions by topic, so the list stays short. All answers are part of the
// page from the start, search engines read every topic.
export function FaqTopics({ faq }: { faq: Faq }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <>
      <div
        role="tablist"
        aria-label={faq.topicsLabel}
        className="mb-space-5 grid grid-cols-2 gap-space-2 md:flex md:justify-center"
      >
        {faq.topics.map((topic, index) => {
          const selected = index === active;
          return (
            <button
              key={topic.name}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`faq-tab-${index}`}
              aria-controls={`faq-panel-${index}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                const next = tabAfterKey(event.key, index, faq.topics.length);
                if (next === undefined) return;
                event.preventDefault();
                setActive(next);
                tabRefs.current[next]?.focus({ preventScroll: true });
              }}
              className={cn(
                "min-h-touch cursor-pointer rounded-pill border border-primary px-space-2 text-small md:px-space-3 font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                selected
                  ? "bg-primary text-on-primary"
                  : "bg-transparent text-primary hover:bg-bg",
              )}
            >
              {topic.name}
            </button>
          );
        })}
      </div>

      {faq.topics.map((topic, index) => (
        <div
          key={topic.name}
          role="tabpanel"
          id={`faq-panel-${index}`}
          aria-labelledby={`faq-tab-${index}`}
          hidden={index !== active}
          className="mx-auto max-w-[65ch] border-t border-border"
        >
          {topic.items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-border"
            >
              <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-space-3 rounded-sm py-space-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
                <h3 className="text-body font-bold text-text">
                  {item.question}
                </h3>
                <Icon
                  icon={ChevronDown}
                  className="text-primary transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <div className="flex flex-col gap-space-3 pb-space-4 text-body text-muted">
                <p>{item.answer}</p>
                {item.steps && (
                  <ol className="flex flex-col gap-space-3">
                    {item.steps.map((step, position) => (
                      <li key={step.title} className="flex gap-space-3">
                        <span
                          aria-hidden="true"
                          className="flex size-step shrink-0 items-center justify-center rounded-pill bg-bg font-bold text-text"
                        >
                          {position + 1}
                        </span>
                        <span>
                          <strong className="block font-bold text-text">
                            {step.title}
                          </strong>
                          {step.text}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </details>
          ))}
        </div>
      ))}
    </>
  );
}
