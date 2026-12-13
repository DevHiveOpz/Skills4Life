import { ChevronDown } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/ui/icon";
import { faq } from "@/content/skills-tuning";

export function FamilienFaq() {
  return (
    <Section id="fragen" tone="surface">
      <div className="mx-auto max-w-[65ch]">
        <div className="mb-space-6 text-center">
          <p className="mb-space-3 text-overline uppercase text-muted">
            {faq.overline}
          </p>
          <h2 className="text-h2 text-text">{faq.headline}</h2>
        </div>

        <div className="border-t border-border">
          {faq.items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-border"
            >
              <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-space-3 rounded-sm py-space-3 text-body-lg font-bold text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
                {item.question}
                <Icon
                  icon={ChevronDown}
                  className="text-primary transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <div className="flex flex-col gap-space-3 pb-space-4 text-body text-muted">
                <p>{item.answer}</p>
                {item.steps && (
                  <ol className="flex flex-col gap-space-3">
                    {item.steps.map((step, index) => (
                      <li key={step.title} className="flex gap-space-3">
                        <span
                          aria-hidden="true"
                          className="flex size-step shrink-0 items-center justify-center rounded-pill bg-bg font-bold text-text"
                        >
                          {index + 1}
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
      </div>
    </Section>
  );
}
