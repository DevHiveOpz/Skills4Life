import { Section } from "@/components/layout/section";
import { recognition } from "@/content/promise";

export function FamilienRecognition() {
  return (
    <Section id="situation" tone="surface">
      <h2 className="mb-space-5 text-center text-h2 text-text">
        {recognition.headline}
      </h2>
      <ul className="mx-auto mb-space-6 grid max-w-5xl gap-space-3 md:grid-cols-3 md:gap-space-4">
        {recognition.signs.map((sign) => (
          <li
            key={sign}
            className="rounded-lg bg-bg p-space-4 text-body text-text"
          >
            {sign}
          </li>
        ))}
      </ul>
      <p className="text-center text-h3 text-primary md:text-h2">
        {recognition.answer.map((sentence) => (
          <span key={sentence} className="block">
            {sentence}
          </span>
        ))}
      </p>
    </Section>
  );
}
