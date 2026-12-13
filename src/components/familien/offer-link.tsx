"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { offers, type OfferName } from "@/content/skills-tuning";
import { chooseOffer } from "@/lib/offer-choice";

// Leads to the booking form and selects the offer there
export function OfferLink({ offer }: { offer: OfferName }) {
  return (
    <Button asChild variant="primary" className="px-space-4">
      <Link href="#booking" onClick={() => chooseOffer(offer)}>
        <span>
          {offers.cta}
          <span className="sr-only"> zu {offer}</span>
        </span>
        <Icon icon={ArrowRight} size={20} />
      </Link>
    </Button>
  );
}
