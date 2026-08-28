import { whatsappUrl } from "../lib/seo-config";

interface Pick {
  label: string;
  message: string;
}

const picks: Pick[] = [
  {
    label: "First safari",
    message:
      "Hi Hugo, this would be our first safari in Tanzania. Where would you start?",
  },
  {
    label: "Photography",
    message:
      "Hi Hugo, I'm coming mainly to photograph wildlife. What would you suggest?",
  },
  {
    label: "Honeymoon",
    message:
      "Hi Hugo, we're planning our honeymoon in Tanzania. Can you help us plan it?",
  },
  {
    label: "With the kids",
    message:
      "Hi Hugo, we're travelling with children and would like a family safari.",
  },
  {
    label: "The Migration",
    message:
      "Hi Hugo, I want to see the Great Migration. When should I come, and where?",
  },
  {
    label: "Safari + Zanzibar",
    message:
      "Hi Hugo, I'd like a safari with a few days on Zanzibar afterwards.",
  },
];

const slug = (label: string) => label.toLowerCase().replace(/[^a-z]+/g, "_");

/**
 * Tap-to-start conversation starters. Each chip opens WhatsApp with the context
 * already written, so Hugo's first reply can be useful instead of "what are you
 * after?". Plain anchors — no JS state, nothing to hydrate.
 */
export default function QuickPickChips({
  className = "",
}: {
  className?: string;
}) {
  const track = (label: string) => {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "whatsapp_click", {
      source: `quickpick_${slug(label)}`,
      path: window.location.pathname,
    });
  };

  return (
    <div className={className}>
      <p className="text-cream/40 text-[11px] tracking-[0.25em] uppercase mb-4">
        Tap what sounds like you
      </p>
      <div className="flex flex-wrap gap-2.5">
        {picks.map((p) => (
          <a
            key={p.label}
            href={whatsappUrl(p.message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(p.label)}
            className="px-4 py-2.5 rounded-full border border-gold/30 text-cream/80 text-sm hover:border-gold hover:text-gold hover:bg-gold/5 active:scale-95 transition-all duration-200"
          >
            {p.label}
          </a>
        ))}
      </div>
    </div>
  );
}
