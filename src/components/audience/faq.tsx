import { FaqTopics } from "@/components/audience/faq-topics";
import { Section } from "@/components/layout/section";
import type { Faq } from "@/content/skills-tuning";

export function AudienceFaq({ faq }: { faq: Faq }) {
  return (
    <Section id="fragen" tone="surface">
      <div className="mb-space-5 text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {faq.overline}
        </p>
        <h2 className="text-h2 text-text">{faq.headline}</h2>
      </div>
      <FaqTopics faq={faq} />
    </Section>
  );
}
