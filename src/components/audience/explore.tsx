import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/ui/icon";
import type { AudiencePages } from "@/content/familien-seiten";

// End of the short main page: one tap to each page with more details
export function AudienceExplore({ area }: { area: AudiencePages }) {
  return (
    <Section id="mehr" tone="surface">
      <div className="mx-auto mb-space-5 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {area.explore.overline}
        </p>
        <h2 className="text-h2 text-text">{area.explore.headline}</h2>
      </div>
      <ul className="mx-auto flex max-w-3xl flex-col divide-y divide-border overflow-hidden rounded-lg bg-bg">
        {area.pages.map((page) => (
          <li key={page.slug}>
            <Link
              href={`${area.parent.href}/${page.slug}`}
              className="flex min-h-touch items-center justify-between gap-space-3 px-space-4 py-space-3 transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
            >
              <span className="flex flex-col">
                <span className="text-body-lg font-bold text-text">
                  {page.title}
                </span>
                <span className="text-small text-muted">{page.teaser}</span>
              </span>
              <Icon
                icon={ChevronRight}
                size={24}
                className="shrink-0 text-primary"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
