import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PLANS = [
  {
    tier: "01",
    name: "Small Tattoos",
    subtitle: "Micro · Minimal · Script",
    from: "R 800",
    unit: "per piece",
    features: [
      "Up to 3 inches",
      "Single session",
      "Custom design included",
      "Premium aftercare kit",
    ],
    accent: "from-[#00d4ff] to-[#a855f7]",
    highlight: false,
  },
  {
    tier: "02",
    name: "Medium Tattoos",
    subtitle: "Statement · Detail · Depth",
    from: "R 2,200",
    unit: "per session",
    features: [
      "4 – 8 inch canvas",
      "Detailed shading & line",
      "Full design consultation",
      "Priority booking",
    ],
    accent: "from-[#ff0a3c] to-[#a855f7]",
    highlight: true,
  },
  {
    tier: "03",
    name: "Full Sleeve Designs",
    subtitle: "Epic · Narrative · Legacy",
    from: "R 12,000",
    unit: "project starting",
    features: [
      "Multi-session coverage",
      "Dedicated lead artist",
      "Story & concept board",
      "VIP lounge access",
    ],
    accent: "from-[#a855f7] to-[#00d4ff]",
    highlight: false,
  },
  {
    tier: "04",
    name: "Piercing Packages",
    subtitle: "Curated · Premium · Paired",
    from: "R 650",
    unit: "from · per session",
    features: [
      "Implant-grade titanium",
      "Anatomical placement",
      "Jewelry fitting included",
      "Follow-up check-in",
    ],
    accent: "from-[#ff0a3c] to-[#00d4ff]",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full bg-[#ff0a3c]/10 blur-[150px]" />
      <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px] rounded-full bg-[#a855f7]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff0a3c]"
          >
            // 06 — INVESTMENT
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-display font-black text-5xl md:text-7xl tracking-tight leading-[0.95]"
          >
            Transparent.
            <br />
            <span className="serif-accent font-normal text-white/60">Premium.</span>
          </motion.h2>
          <p className="mt-6 text-white/60 max-w-2xl">
            Every quote is custom-built for your vision. These are starting
            points — your final price is determined by size, placement,
            complexity, and session time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative group glass rounded-2xl p-8 overflow-hidden transition-all duration-500 ${
                p.highlight ? "border-[#ff0a3c]/40 lg:-translate-y-4" : ""
              }`}
            >
              {/* shimmer border for highlight */}
              {p.highlight && <div className="absolute inset-0 shimmer-border rounded-2xl pointer-events-none" />}

              <div
                className={`absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-30 blur-3xl transition-opacity duration-700`}
              />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className={`bg-gradient-to-br ${p.accent} text-transparent bg-clip-text font-display text-5xl font-black`}>
                    {p.tier}
                  </div>
                  {p.highlight && (
                    <span className="text-[9px] font-mono tracking-[0.25em] bg-[#ff0a3c] text-white px-2 py-1 rounded-full">
                      MOST BOOKED
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">{p.name}</h3>
                <p className="mt-1 text-xs text-white/50 serif-accent">{p.subtitle}</p>

                <div className="mt-6 py-5 border-y border-white/10">
                  <div className="font-mono text-[10px] tracking-[0.25em] text-white/50">
                    STARTING FROM
                  </div>
                  <div className="mt-1 font-display text-4xl font-black text-white">
                    {p.from}
                  </div>
                  <div className="font-mono text-[10px] tracking-wider text-white/40 mt-1">
                    {p.unit}
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-white/75">
                      <span className="mt-1 w-1 h-1 rounded-full bg-[#ff0a3c]" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-[11px] font-semibold tracking-[0.2em] uppercase transition ${
                    p.highlight
                      ? "bg-gradient-to-r from-[#ff0a3c] to-[#a855f7] text-white hover:shadow-[0_0_40px_-4px_rgba(255,10,60,0.6)]"
                      : "border border-white/15 text-white/80 hover:border-white/40"
                  }`}
                >
                  Book Now <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
