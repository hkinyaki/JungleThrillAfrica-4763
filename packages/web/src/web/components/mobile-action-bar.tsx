import { useEffect, useState } from "react";
import { Link } from "wouter";
import { MessageCircle, Mail } from "lucide-react";
import { whatsappUrl } from "../lib/seo-config";

/**
 * Thumb-reachable action bar, mobile only. Appears once the visitor has scrolled
 * past the hero so it never covers the opening statement, and hides again at the
 * very bottom where the footer CTAs already live.
 *
 * Mounted hidden and revealed on scroll — the prerenderer never scrolls, so this
 * stays out of the static HTML and can't be mistaken for cloaked content.
 */
export default function MobileActionBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearBottom =
        y + window.innerHeight > document.documentElement.scrollHeight - 720;
      setShow(y > window.innerHeight * 0.85 && !nearBottom);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const track = () => {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "whatsapp_click", {
      source: "mobile_action_bar",
      path: window.location.pathname,
    });
  };

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 action-bar px-4 pt-3 bg-dark/95 backdrop-blur-md border-t border-gold/15 transition-transform duration-500 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-2.5">
        <a
          href={whatsappUrl(
            "Hi Hugo, I'm on your site and I'd like to talk about planning a Tanzania safari.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={track}
          tabIndex={show ? 0 : -1}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gold text-dark font-bold text-[13px] tracking-[0.12em] uppercase active:scale-[0.98] transition-transform"
        >
          <MessageCircle size={16} />
          Chat with Hugo
        </a>
        <Link
          to="/contact"
          tabIndex={show ? 0 : -1}
          aria-label="Send an enquiry form instead"
          className="w-[52px] h-[52px] flex items-center justify-center border border-cream/25 text-cream/80 active:scale-95 transition-transform"
        >
          <Mail size={18} />
        </Link>
      </div>
    </div>
  );
}
