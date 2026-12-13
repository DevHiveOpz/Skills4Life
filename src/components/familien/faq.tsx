import { FaqTopics } from "@/components/familien/faq-topics";
import { Section } from "@/components/layout/section";
import { allQuestions, faq } from "@/content/skills-tuning";

// The same questions and answers in a form that search engines understand
const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "de-CH",
  mainEntity: allQuestions.map(({ question, answer, steps = [] }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: [answer, ...steps.map((s) => `${s.title}: ${s.text}`)].join(" "),
    },
  })),
};

export function FamilienFaq() {
  return (
    <Section id="fragen" tone="surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="mb-space-5 text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {faq.overline}
        </p>
        <h2 className="text-h2 text-text">{faq.headline}</h2>
      </div>
      <FaqTopics />
    </Section>
  );
}
