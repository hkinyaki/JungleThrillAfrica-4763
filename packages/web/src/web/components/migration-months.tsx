import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, MapPin } from "lucide-react";

interface MonthState {
  month: string;
  short: string;
  where: string;
  note: string;
}

/**
 * Broad, honest guidance only. The herds move with the rain, so every entry is
 * hedged — no exact crossing dates, no promises. Anyone wanting certainty for
 * their own dates is pushed to message Hugo.
 */
const months: MonthState[] = [
  {
    month: "January",
    short: "Jan",
    where: "Southern Serengeti & Ndutu",
    note: "Calving season is building. Short grass plains, huge concentrations, and predators never far behind.",
  },
  {
    month: "February",
    short: "Feb",
    where: "Southern Serengeti & Ndutu",
    note: "Usually the heart of the calving. Thousands of wildebeest born within weeks — the most intense predator action of the year.",
  },
  {
    month: "March",
    short: "Mar",
    where: "Southern plains, starting to gather",
    note: "The herds are still south but beginning to mass. Quieter in camp, and the light after the rains is superb.",
  },
  {
    month: "April",
    short: "Apr",
    where: "Moving through the central Serengeti",
    note: "Long rains. Green, dramatic and very few vehicles. Good value, and my kind of month if you don't mind a wet afternoon.",
  },
  {
    month: "May",
    short: "May",
    where: "Central Serengeti, heading north-west",
    note: "The columns start to form — often kilometres long. One of the most underrated months to be out there.",
  },
  {
    month: "June",
    short: "Jun",
    where: "Western Corridor & Grumeti",
    note: "Dry season begins. Herds press west, with river crossings possible along the way.",
  },
  {
    month: "July",
    short: "Jul",
    where: "Northern Serengeti, first Mara crossings",
    note: "The Mara River crossings typically begin. Peak season starts — worth booking well ahead.",
  },
  {
    month: "August",
    short: "Aug",
    where: "Northern Serengeti & the Mara River",
    note: "Usually the strongest window for crossings. Nothing is guaranteed — the herds decide — but this is when odds are best.",
  },
  {
    month: "September",
    short: "Sep",
    where: "Northern Serengeti",
    note: "Crossings often continue. Slightly quieter than August, with the same dry-season game viewing.",
  },
  {
    month: "October",
    short: "Oct",
    where: "North, beginning to drift south",
    note: "The herds start the return. A good month if you want the north without full peak-season pricing.",
  },
  {
    month: "November",
    short: "Nov",
    where: "Eastern & central Serengeti",
    note: "Short rains push the herds south again. Green, fresh, and excellent for birds.",
  },
  {
    month: "December",
    short: "Dec",
    where: "Back on the southern plains",
    note: "The herds arrive back south. Festive season fills up early, so plan ahead.",
  },
];

/**
 * Where the herds usually are, month by month. Defaults to the current month so
 * a visitor lands on something immediately relevant to them.
 */
export default function MigrationMonths() {
  const [active, setActive] = useState(() => new Date().getMonth());
  const current = months[active] ?? months[0]!;

  return (
    <div>
      {/* Month rail — swipeable on mobile, wraps on desktop */}
      <div
        className="flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center md:overflow-visible"
        style={{ scrollbarWidth: "none" }}
        role="tablist"
        aria-label="Choose a month"
      >
        {months.map((m, i) => (
          <button
            key={m.short}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`flex-shrink-0 px-4 py-2 text-xs tracking-[0.15em] uppercase border transition-all duration-200 active:scale-95 ${
              i === active
                ? "bg-gold text-dark border-gold font-bold"
                : "border-cream/15 text-cream/60 hover:border-gold/50 hover:text-cream"
            }`}
          >
            {m.short}
          </button>
        ))}
      </div>

      <div className="mt-8 p-6 sm:p-8 bg-surface-light/40 border border-white/5">
        <div className="flex items-start gap-3">
          <MapPin size={18} className="text-gold flex-shrink-0 mt-1" />
          <div>
            <p className="text-gold text-[11px] tracking-[0.25em] uppercase mb-2">
              {current.month}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-cream mb-3 leading-snug">
              {current.where}
            </h3>
            <p className="text-cream/65 leading-relaxed">{current.note}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
        <Link
          to="/guides/great-migration-river-crossings"
          className="inline-flex items-center gap-2 text-gold text-sm tracking-[0.1em] uppercase hover:gap-3 transition-all duration-300"
        >
          The full migration guide
          <ArrowRight size={14} />
        </Link>
        <p className="text-cream/35 text-xs leading-relaxed">
          The herds follow the rain, so timings shift year to year. Tell me your
          dates and I'll tell you honestly what to expect.
        </p>
      </div>
    </div>
  );
}
