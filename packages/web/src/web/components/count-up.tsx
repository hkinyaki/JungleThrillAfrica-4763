import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  to: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  /** Milliseconds for the whole count. */
  duration?: number;
}

/**
 * Counts up when scrolled into view.
 *
 * Deliberately seeded with the FINAL value and only armed after the first real
 * user scroll or touch. The prerenderer loads each route in headless Chrome and
 * never scrolls, so the static HTML always ships the finished number — no risk
 * of baking "0" or a half-counted value into an indexed page.
 */
export default function CountUp({
  to,
  prefix = "",
  suffix = "",
  className,
  duration = 1200,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let io: IntersectionObserver | null = null;
    let frame = 0;

    const run = () => {
      if (done.current) return;
      done.current = true;
      setValue(0);
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(to * eased));
        if (p < 1) frame = requestAnimationFrame(tick);
        else setValue(to);
      };
      frame = requestAnimationFrame(tick);
    };

    const arm = () => {
      window.removeEventListener("scroll", arm);
      window.removeEventListener("touchstart", arm);
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io?.disconnect();
            run();
          }
        },
        { threshold: 0.4 },
      );
      io.observe(el);
    };

    window.addEventListener("scroll", arm, { once: true, passive: true });
    window.addEventListener("touchstart", arm, { once: true, passive: true });

    return () => {
      window.removeEventListener("scroll", arm);
      window.removeEventListener("touchstart", arm);
      io?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
