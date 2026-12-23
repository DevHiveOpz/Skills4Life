import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BackgroundVideo } from "@/components/ui/background-video";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TypedWords } from "@/components/ui/typed-words";
import { Section } from "@/components/layout/section";
import type { Hero } from "@/content/familien";

// The video is portrait. This crop keeps faces in view in all scenes.
const mediaCrop = "object-cover object-[center_33%]";

// Phones: clear video on top, text below, together one screen high.
// Large screens: text on the left, clear video on the right.
export function AudienceHero({ hero }: { hero: Hero }) {
  return (
    <Section
      id="hero"
      tone="primary"
      className="relative isolate mt-header pt-0 pb-space-5 lg:flex lg:min-h-[calc(100svh-var(--size-header))] lg:items-center lg:py-space-8"
    >
      <div className="relative -z-10 -mx-space-3 h-[calc(100svh-var(--size-header)-var(--size-hero-text))] min-h-[32svh] overflow-hidden md:-mx-space-4 lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full lg:w-3/5">
        <Image
          src={hero.video.poster}
          alt={hero.video.alt}
          fill
          // The video soon covers the poster, so phones get a smaller, faster file
          sizes="(min-width: 1024px) 60vw, 50vw"
          preload
          fetchPriority="high"
          className={mediaCrop}
        />
        <BackgroundVideo
          src={hero.video.src}
          srcLarge={hero.video.srcLarge}
          pauseLabel={hero.video.pause}
          playLabel={hero.video.play}
          className={`absolute inset-0 size-full ${mediaCrop}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-t from-primary to-transparent lg:inset-y-0 lg:right-auto lg:h-full lg:w-1/2 lg:bg-linear-to-r lg:via-primary/85 lg:via-40%"
        />
      </div>

      <div className="mx-auto max-w-[65ch] text-center lg:mx-0 lg:w-1/2 lg:text-left">
        <p className="mb-space-2 text-overline uppercase text-on-primary lg:mb-space-3">
          {hero.overline}
        </p>

        <h1 className="mb-space-2 text-h1 text-on-primary lg:mb-space-4 lg:text-display">
          <span className="sr-only">{hero.headline.full}</span>
          <span aria-hidden="true">{hero.headline.start} </span>
          <TypedWords
            prefix={hero.headline.prefix}
            words={hero.headline.endings}
          />
        </h1>

        <p className="mb-space-4 text-body-lg text-on-primary lg:mb-space-5">
          {hero.leadStart}{" "}
          <span className="hidden lg:inline">{hero.leadMore}</span>
        </p>

        <Button
          asChild
          variant="onDark"
          className="px-space-3 whitespace-normal shadow-cta sm:px-space-5"
        >
          <Link href={hero.cta.href}>
            <span>{hero.cta.label}</span>
            <Icon icon={ArrowRight} size={20} className="hidden sm:block" />
          </Link>
        </Button>
        <p className="mt-space-2 text-small text-on-primary">{hero.cta.note}</p>
      </div>
    </Section>
  );
}
