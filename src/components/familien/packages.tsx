import { PackageSwitch } from "@/components/familien/package-switch";
import { Section } from "@/components/layout/section";
import { packages } from "@/content/skills-tuning";

export function FamilienPackages() {
  return (
    <Section id="pakete">
      <div className="mx-auto mb-space-5 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {packages.overline}
        </p>
        <h2 className="mb-space-3 text-h2 text-text">{packages.headline}</h2>
        <p className="text-body-lg text-muted">{packages.lead}</p>
      </div>
      <PackageSwitch />
    </Section>
  );
}
