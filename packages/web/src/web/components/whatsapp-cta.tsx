import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "../lib/seo-config";

interface WhatsAppCtaProps {
  /** Prefilled first message, so Hugo sees the context immediately. */
  message: string;
  /** Where this CTA lives, for GA4 attribution. */
  source: string;
  label?: string;
  /** Override the button styling (nav uses a more compact treatment). */
  className?: string;
  /** Hide the icon where space is tight. */
  showIcon?: boolean;
  /** Extra work on click, e.g. closing the mobile menu. */
  onClick?: () => void;
}

const defaultClassName =
  "inline-flex items-center gap-2 px-8 py-4 bg-gold text-dark font-bold text-sm tracking-[0.15em] uppercase hover:bg-gold-light transition-all duration-300";

/**
 * Primary "talk to Hugo" button. Goes straight to WhatsApp — the label promises
 * WhatsApp, so the href has to actually be WhatsApp. Fires the same
 * `whatsapp_click` GA4 event as the floating button, tagged by source.
 */
export default function WhatsAppCta({
  message,
  source,
  label = "Let's Talk on WhatsApp",
  className = defaultClassName,
  showIcon = true,
  onClick,
}: WhatsAppCtaProps) {
  const trackClick = () => {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "whatsapp_click", {
      source,
      path: window.location.pathname,
    });
    onClick?.();
  };

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      className={className}
    >
      {showIcon && <MessageCircle size={16} />}
      {label}
    </a>
  );
}
