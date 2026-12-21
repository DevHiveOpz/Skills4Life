"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { checkHref } from "@/content/familien-seiten";
import { offers, type OfferName } from "@/content/skills-tuning";

// The next step after an offer is the Eltern-Check; booking comes after it
export function OfferLink({ offer }: { offer: OfferName }) {
  return (
    <Button asChild variant="primary" className="px-space-4">
      <Link href={checkHref}>
        <span>
          {offers.cta}
          <span className="sr-only"> zu {offer}</span>
        </span>
        <Icon icon={ArrowRight} size={20} />
      </Link>
    </Button>
  );
}
