"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { proof } from "@/content/proof";
import { cn } from "@/lib/utils";

type SectionId = keyof typeof proof.voices;

/** The section in the middle of the screen that has a voice, or nothing */
function currentSection(): SectionId | undefined {
  const middle = window.innerHeight / 2;
  for (const section of document.querySelectorAll("main section[id]")) {
    const { top, bottom } = section.getBoundingClientRect();
    if (top <= middle && bottom > middle) {
      return section.id in proof.voices ? (section.id as SectionId) : undefined;
    }
  }
}

// A parent's voice and the next step, in view while scrolling. The voice
// changes with the section. Sits next to the WhatsApp button.
export function ProofBar() {
  const [visible, setVisible] = useState(false);
  const [section, setSection] = useState<SectionId>("augenhoehe");

  useEffect(() => {
    const update = () => {
      const current = currentSection();
      setVisible(current !== undefined);
      // Keep the last voice while the line fades out
      if (current) setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const voice = proof.voices[section];

  return (
    <Link
      href={proof.href}
      data-proof-bar
      inert={!visible}
      className={cn(
        "fixed right-space-8 bottom-space-4 left-space-3 z-40 flex min-h-touch items-center justify-between gap-space-3 rounded-lg border border-border bg-surface px-space-3 py-space-2 transition-opacity duration-200 hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none md:right-auto md:left-space-4 md:max-w-md",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <span className="flex min-w-0 flex-col gap-space-1">
        <span className="text-small text-muted">
          <Icon
            icon={Star}
            size={20}
            className="mr-space-1 inline-block align-text-bottom text-primary"
          />
          <span className="hidden md:inline">{proof.rating}: </span>«
          {voice.quote}»
          <span className="hidden md:inline">, {voice.author}</span>
        </span>
        <span className="text-small font-bold text-primary">{proof.cta}</span>
      </span>
      <span className="flex size-space-5 shrink-0 items-center justify-center rounded-pill bg-primary text-on-primary">
        <Icon icon={ArrowRight} size={20} />
      </span>
    </Link>
  );
}
