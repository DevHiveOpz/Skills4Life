"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { whatsappHref } from "@/components/whatsapp-button";
import { audienceOf, menuOf, navigation } from "@/content/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Logo on the left, next step on the right. The bar stays at the top of every
// page, so the button can always be reached. Menu and button fit the audience
// of the page (Familien or Lehrbetriebe). At the very top it is outlined,
// because the first screen has its own main button.
export function Navigation() {
  const pathname = usePathname();
  const area = audienceOf(pathname);
  const items = menuOf(area);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    // The page can already be scrolled when this loads
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        isScrolled ? "border-border bg-surface" : "border-transparent bg-bg",
      )}
    >
      <div className="mx-auto flex h-header max-w-page items-center justify-between gap-space-3 px-space-3 md:px-space-4">
        <Link href="/" aria-label={navigation.home} className="shrink-0">
          <Logo className="text-xl" />
        </Link>

        <div className="flex items-center gap-space-2 lg:gap-space-5">
          <nav aria-label={navigation.menuLabel} className="hidden lg:block">
            <ul className="flex items-center gap-space-4">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-touch items-center text-small font-semibold whitespace-nowrap text-muted transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Button
            asChild
            variant={isScrolled ? "primary" : "secondary"}
            className="px-space-3 text-small lg:px-space-4"
          >
            <Link href={area.cta.href} data-header-cta>
              <span className="sm:hidden">{area.cta.short}</span>
              <span className="hidden sm:inline">{area.cta.medium}</span>
            </Link>
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={navigation.openMenu}
                className="flex size-touch items-center justify-center rounded-pill text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
              >
                <Icon icon={Menu} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="w-full border-none bg-bg sm:w-96"
            >
              <div className="flex h-full flex-col justify-between gap-space-5 px-space-4 pt-space-7 pb-space-5">
                <nav aria-label={navigation.menuLabel}>
                  <ul className="flex flex-col">
                    {items.map((item) => (
                      <li key={item.href} className="border-b border-border">
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center py-space-3 text-h3 text-text hover:text-primary"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="flex flex-col gap-space-3">
                  <Button
                    asChild
                    variant="primary"
                    className="px-space-3 whitespace-normal"
                  >
                    <Link href={area.cta.href} onClick={() => setIsOpen(false)}>
                      <span>{area.cta.long}</span>
                      <Icon icon={ArrowRight} size={20} />
                    </Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <a
                      href={whatsappHref(pathname)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon icon={MessageCircle} size={20} />
                      <span>{navigation.whatsapp.long}</span>
                    </a>
                  </Button>
                  <Button asChild variant="secondary">
                    <a href={`tel:${site.phone.replaceAll(" ", "")}`}>
                      <Icon icon={Phone} size={20} />
                      <span>{site.phone}</span>
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
