import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProofBar } from "@/components/familien/proof-bar";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  checkHref,
  familienHref,
  familienPages,
} from "@/content/familien-seiten";
import { navigation } from "@/content/navigation";

type FamilienSubpageProps = {
  /** Slug from familienPages.pages, or the Eltern-Check */
  slug: string;
  children: React.ReactNode;
};

// Frame of every page below /familien: where you are and the page title on
// top, the sections in the middle, and at the end the next step (Eltern-Check)
// with a link to the next page, so no page is a dead end.
export function FamilienSubpage({ slug, children }: FamilienSubpageProps) {
  const pages = familienPages.pages;
  const index = pages.findIndex((page) => page.slug === slug);
  const page = index >= 0 ? pages[index] : familienPages.check;
  const next = index >= 0 ? pages[(index + 1) % pages.length] : undefined;

  return (
    <>
      <div className="mt-header bg-bg pt-space-5 md:pt-space-6">
        <Container>
          <nav aria-label={familienPages.breadcrumbLabel}>
            <ol className="mb-space-2 flex items-center gap-space-1 text-small text-muted">
              <li>
                <Link
                  href={familienPages.parent.href}
                  className="flex min-h-touch items-center font-semibold text-primary hover:underline"
                >
                  {familienPages.parent.label}
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon icon={ChevronRight} size={20} />
              </li>
              <li aria-current="page">{page.label}</li>
            </ol>
          </nav>
          <h1 className="text-h1 text-text">{page.title}</h1>
        </Container>
      </div>

      {children}

      {next && (
        <Section tone="surface">
          <div className="mx-auto flex max-w-[65ch] flex-col items-center gap-space-4 text-center">
            <p className="text-body-lg font-bold text-text">
              {familienPages.checkInvite}
            </p>
            <Button
              asChild
              variant="primary"
              className="px-space-4 whitespace-normal sm:px-space-5"
            >
              <Link href={checkHref}>
                <span>{navigation.cta.long}</span>
                <Icon icon={ArrowRight} size={20} />
              </Link>
            </Button>
            <Link
              href={familienHref(next.slug)}
              className="mt-space-3 flex min-h-touch items-center gap-space-1 text-body font-bold text-primary hover:underline"
            >
              <span>
                {familienPages.next}: {next.title}
              </span>
              <Icon icon={ArrowRight} size={20} />
            </Link>
          </div>
        </Section>
      )}

      <ProofBar />
    </>
  );
}
