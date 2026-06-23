import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { ASSETS } from "../data/assets";

export default function Artists() {
  return (
    <section id="artists" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#ff0a3c]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-mono text-[11px] tracking-[0.4em] text-[#ff0a3c]"
            >
              // 03 — THE ARTISTS
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-5 font-display font-black text-5xl md:text-7xl tracking-tight leading-[0.95]"
            >
              The <span className="serif-accent font-normal text-white/60">Masters</span> Behind The Ink.
            </motion.h2>
          </div>
          <p className="max-w-md text-white/60">
            Each artist is a specialist — not a generalist. Curated,
            disciplined, obsessive about craft.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ASSETS.artists.map((a, i) => (
            <motion.article
              key={a.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative glass rounded-2xl overflow-hidden"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={a.img}
                  alt={a.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/20 to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-t from-[#ff0a3c]/30 via-transparent to-transparent" />

                {/* Top tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div className="glass-strong rounded-full px-3 py-1 flex items-center gap-1">
                    <Star size={11} className="text-[#ff0a3c] fill-[#ff0a3c]" />
                    <span className="text-[10px] font-mono tracking-wider text-white">{a.rating}</span>
                  </div>
                  <div className="font-mono text-[10px] tracking-wider text-white/60">
                    {a.years}Y EXP
                  </div>
                </div>

                {/* Bottom meta */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="font-mono text-[10px] tracking-[0.3em] text-[#ff0a3c] mb-1">
                    {a.role.split("·")[0].trim().toUpperCase()}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white leading-tight">
                    {a.name}
                  </h3>
                  <div className="mt-1 text-xs text-white/60">{a.role.split("·").slice(1).join("·")}</div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {a.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-mono tracking-wider px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/70"
                      >
                        {t.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-center justify-between border-t border-white/5">
                <div className="font-mono text-[10px] tracking-[0.25em] text-white/50">
                  BOOK SESSION
                </div>
                <a
                  href="#contact"
                  className="w-8 h-8 rounded-full border border-white/15 grid place-items-center group-hover:bg-[#ff0a3c] group-hover:border-[#ff0a3c] transition"
                >
                  <span className="text-xs group-hover:translate-x-0.5 transition">→</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
