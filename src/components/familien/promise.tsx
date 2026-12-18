import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PromiseSwitch } from "@/components/familien/promise-switch";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { navigation } from "@/content/navigation";
import { promise } from "@/content/promise";

export function FamilienPromise() {
  return (
    <Section id="versprechen" tone="surface">
      <div className="mx-auto mb-space-5 max-w-[65ch] text-center">
        <p className="mb-space-3 text-overline uppercase text-muted">
          {promise.overline}
        </p>
        <h2 className="mb-space-3 text-h2 text-text">{promise.headline}</h2>
        <p className="text-body-lg text-muted">{promise.lead}</p>
      </div>

      <PromiseSwitch />

      <figure className="mx-auto mt-space-6 max-w-5xl">
        <figcaption className="mb-space-3 text-center text-body font-bold text-text">
          {promise.notes.title}
        </figcaption>
        <div className="grid grid-cols-2 gap-space-3 md:gap-space-4">
          {promise.notes.items.map((note) => (
            <div key={note.label}>
              <Image
                src={note.image}
                alt={note.alt}
                width={1000}
                height={700}
                sizes="(min-width: 1024px) 500px, 50vw"
                className="mb-space-2 h-auto w-full rounded-sm border border-border md:rounded-lg"
              />
              <p className="text-center text-small text-muted">{note.label}</p>
            </div>
          ))}
        </div>
      </figure>

      <div className="mx-auto mt-space-5 max-w-[65ch] text-center">
        <p className="mb-space-4 text-body text-muted">
          <strong className="font-bold text-text">
            {promise.honest.title}
          </strong>{" "}
          {promise.honest.text}
        </p>
        <p className="mb-space-3 text-body-lg font-bold text-text">
          {promise.invite}
        </p>
        <Button
          asChild
          variant="primary"
          className="px-space-4 whitespace-normal sm:px-space-5"
        >
          <Link href={navigation.cta.href}>
            <span>{navigation.cta.long}</span>
            <Icon icon={ArrowRight} size={20} />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
