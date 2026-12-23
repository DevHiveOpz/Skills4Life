"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { checkHref, familienHref } from "@/content/familien-seiten";

// Sections that moved from /familien to their own page. Old links (Google,
// shared messages, bookmarks) such as /familien#angebote land on the new page.
const moved: Record<string, string> = {
  ablauf: familienHref("so-funktionierts"),
  geschichte: familienHref("so-funktionierts"),
  angebote: familienHref("angebote"),
  pakete: familienHref("angebote"),
  ansatz: familienHref("ansatz"),
  about: familienHref("ueber-uns"),
  stimmen: familienHref("ueber-uns"),
  fragen: familienHref("fragen"),
  standortbestimmung: checkHref,
  booking: `${checkHref}#booking`,
};

export function LegacyAnchors() {
  const router = useRouter();
  useEffect(() => {
    const target = moved[window.location.hash.slice(1)];
    if (target) router.replace(target);
  }, [router]);
  return null;
}
