import { motion } from "framer-motion";
import { useState } from "react";
import { ASSETS } from "../data/assets";

const FILTERS = ["all", "realism", "blackwork", "fineline", "tribal", "custom", "piercing"] as const;

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [active, setActive] = useState<number | null>(null);

  const combined = [
    ...ASSETS.portfolio,
    ...ASSETS.piercing.map((p) => ({ ...p, cat: "piercing" })),
  ];
  const visible = filter === "all" ? combined : combined.filter((x) => x.cat === filter);

  return (
    <section id="portfolio" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#070709] to-[#050506]" />
      <div className="absolute inset-0 grid-overlay opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-mono text-[11px] tracking-[0.4em] text-[#ff0a3c]"
            >
              // 04 — PORTFOLIO
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-5 font-display font-black text-5xl md:text-7xl tracking-tight leading-[0.95]"
            >
              The <span className="serif-accent font-normal text-white/60">Gallery</span> Wall.
            </motion.h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-[11px] font-mono tracking-[0.2em] uppercase border transition-all ${
                  filter === f
                    ? "bg-gradient-to-r from-[#ff0a3c] to-[#a855f7] border-transparent text-white glow-red"
                    : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-ish grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {visible.map((item, i) => (
            <motion.figure
              key={`${item.src}-${filter}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="relative group mb-5 break-inside-avoid overflow-hidden rounded-2xl"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <img
                src={item.src}
                alt={item.title}
                className={`w-full h-auto object-cover transition-all duration-[1.2s] ${
                  active === i ? "scale-110 brightness-110" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent opacity-90" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-t from-[#ff0a3c]/20 via-transparent to-[#00d4ff]/10" />

              {/* Caption */}
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition duration-500">
                <div className="font-mono text-[10px] tracking-[0.3em] text-[#ff0a3c] mb-1">
                  {item.cat.toUpperCase()}
                </div>
                <div className="font-display text-xl font-bold text-white">{item.title}</div>
              </figcaption>

              {/* Corner marker */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/70 group-hover:bg-[#ff0a3c] transition" />
            </motion.figure>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="#contact" className="btn-premium">
            Commission Your Piece
          </a>
        </div>
      </div>
    </section>
  );
}
