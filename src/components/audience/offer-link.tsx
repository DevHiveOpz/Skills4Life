"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

// The next step after an offer: Eltern-Check, or the check for companies
export function OfferLink({
  offer,
  href,
  label,
}: {
  offer: string;
  href: string;
  label: string;
}) {
  return (
    <Button asChild variant="primary" className="px-space-4">
      <Link href={href}>
        <span>
          {label}
          <span className="sr-only"> zu {offer}</span>
        </span>
        <Icon icon={ArrowRight} size={20} />
      </Link>
    </Button>
  );
}
