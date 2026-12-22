import { MessageCircle } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { navigation } from "@/content/navigation";
import { site } from "@/lib/site";

export const whatsappHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(navigation.whatsapp.message)}`;

// Stays in the bottom right corner on every page (instead of the chat).
// Phones: a round button, next to the line with a parent's voice.
// Larger screens: with the word WhatsApp.
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={navigation.whatsapp.long}
      title={navigation.whatsapp.long}
      data-whatsapp
      className="fixed right-space-4 bottom-space-4 z-40 flex size-space-7 items-center justify-center gap-space-2 rounded-pill border-2 border-surface bg-primary text-button text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:w-auto md:px-space-4"
    >
      <Icon icon={MessageCircle} size={32} />
      <span className="hidden md:inline">{navigation.whatsapp.label}</span>
    </a>
  );
}
