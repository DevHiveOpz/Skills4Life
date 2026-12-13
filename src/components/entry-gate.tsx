"use client";

import * as m from "framer-motion/m";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, School, Star, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { reviews } from "@/content/familien";
import { navigation } from "@/content/navigation";
import { home } from "@/content/home";
import { site } from "@/lib/site";

const audiences = [
  {
    href: "/familien",
    ...home.audiences.familien,
    icon: Heart,
  },
  {
    href: "/schulen",
    ...home.audiences.schulen,
    icon: School,
  },
  {
    href: "/vereine",
    ...home.audiences.vereine,
    icon: Trophy,
  },
];

// How long the logo is shown on its own before it blurs into the background
const INTRO_MS = 1600;

export function EntryGate() {
  const [showChoices, setShowChoices] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowChoices(true), INTRO_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative min-h-[100svh] bg-[#F3E8D7] flex items-center justify-center overflow-hidden px-4 py-12"
      onClick={() => setShowChoices(true)}
    >
      {/* Logo: appears, then blurs and fades into the background */}
      <m.div
        initial={{ opacity: 0 }}
        animate={
          showChoices
            ? { opacity: 0.22, filter: "blur(10px)" }
            : { opacity: 1, filter: "blur(0px)" }
        }
        transition={{ duration: showChoices ? 1.1 : 0.9, ease: "easeOut" }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <Logo className="text-[13vw] sm:text-7xl md:text-8xl" />
      </m.div>

      {/* Choices */}
      <m.div
        initial={false}
        animate={showChoices ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.7, delay: showChoices ? 0.35 : 0 }}
        className={`relative w-full max-w-4xl ${showChoices ? "" : "pointer-events-none"}`}
        aria-hidden={!showChoices}
      >
        <div className="mb-space-5 text-center">
          <p className="mb-space-2 text-overline uppercase text-muted">
            {home.overline}
          </p>
          <h1 className="mb-space-3 text-display text-text">{home.headline}</h1>
          <p className="text-body-lg font-bold text-text">{home.lead}</p>
          <p className="mx-auto max-w-[65ch] text-body-lg text-muted">
            {home.text}
          </p>
          <a
            href={site.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={showChoices ? 0 : -1}
            className="mt-space-2 inline-flex min-h-touch items-center gap-space-2 text-small font-semibold text-primary hover:underline"
          >
            <Icon icon={Star} size={20} />
            {reviews.rating}
          </a>
        </div>
        <p className="mb-space-3 text-center text-body font-bold text-text">
          {home.question}
        </p>

        <div className="grid gap-3 md:gap-4 md:grid-cols-3">
          {audiences.map(({ href, title, text, icon }) => (
            <Link
              key={href}
              href={href}
              tabIndex={showChoices ? 0 : -1}
              className="group flex items-center gap-4 md:block rounded-2xl bg-white/80 backdrop-blur-sm border border-[#E8DCC8] p-5 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:bg-white transition-all"
            >
              <div className="w-12 h-12 shrink-0 rounded-full bg-[#F3E8D7] flex items-center justify-center md:mb-4 text-[#2F3E4E]">
                <Icon icon={icon} size={24} />
              </div>
              <div className="flex-1">
                <h2 className="font-headline text-xl md:text-2xl text-[#0B0B0B] md:mb-2">
                  {title}
                </h2>
                <p className="text-[#5A5A5A] text-sm md:mb-6">{text}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-[#2F3E4E] font-semibold text-sm">
                <span className="hidden md:inline">{home.next}</span>
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-space-3 text-center">
          <Button asChild variant="link" className="whitespace-normal">
            <Link href={navigation.cta.href} tabIndex={showChoices ? 0 : -1}>
              <span>{navigation.cta.long}</span>
              <Icon icon={ArrowRight} size={20} />
            </Link>
          </Button>
        </div>
      </m.div>
    </section>
  );
}
