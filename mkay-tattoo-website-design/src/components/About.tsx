import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const TIMELINE = [
  { year: "2020", title: "Studio Origins", text: "A needle. A vision. MKAY opens its first door in Modimolle." },
  { year: "2022", title: "Skill Expansion & Recognition", text: "Mastering realism, blackwork, and precision piercing technique." },
  { year: "2024", title: "Full Custom Specialization", text: "Becoming the region's destination for bespoke body art." },
  { year: "2026", title: "MKAY 3.0 Evolution Era", text: "Reborn as a luxury creative studio. The new standard." },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} id="about" className="relative py-32 md:py-44 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-20 -left-32 w-[500px] h-[500px] rounded-full bg-[#ff0a3c]/15 blur-[120px]" />
      <div className="absolute bottom-20 -right-32 w-[500px] h-[500px] rounded-full bg-[#a855f7]/15 blur-[120px]" />
      <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        {/* Heading */}
        <div className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff0a3c]"
          >
            // 01 — THE STUDIO
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-display font-black text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95]"
          >
            Art That <span className="serif-accent font-normal text-white/60">Lives On</span>{" "}
            <span className="text-gradient-neon">Skin.</span>
          </motion.h2>
        </div>

        <div className="mt-20 grid lg:grid-cols-12 gap-10">
          {/* Story */}
          <motion.div
            style={{ y }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <p className="text-lg md:text-xl text-white/75 leading-relaxed">
              MKAY 3.0 is a premium identity-focused studio that treats every
              client like a living canvas. We specialize in{" "}
              <span className="text-white">custom tattoos</span> and{" "}
              <span className="text-white">precision piercings</span> —
              engineered for individuality, built for self-expression.
            </p>
            <p className="mt-6 text-base text-white/60 leading-relaxed">
              Every appointment is a ritual. Every line is intentional. Our
              hygiene standards mirror surgical protocol — because your skin
              deserves nothing less than elite-level craftsmanship.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { n: "2K+", l: "Commissions" },
                { n: "9yr", l: "Experience" },
                { n: "5.0", l: "Rating" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-xl p-5">
                  <div className="font-display text-3xl font-black text-gradient-neon">{s.n}</div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-white/50 mt-1">{s.l.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="relative">
              <div className="absolute left-[19px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#ff0a3c] via-[#a855f7] to-transparent" />
              <div className="space-y-8">
                {TIMELINE.map((t, i) => (
                  <motion.div
                    key={t.year}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative pl-14 group"
                  >
                    <div className="absolute left-0 top-1 w-10 h-10 rounded-full border border-[#ff0a3c]/40 bg-[#0a0a0c] grid place-items-center group-hover:glow-red transition">
                      <span className="font-mono text-[10px] text-[#ff0a3c]">{t.year}</span>
                    </div>
                    <div className="glass rounded-xl p-6 hover:border-[#a855f7]/40 transition">
                      <div className="font-mono text-[10px] tracking-[0.3em] text-white/40 mb-1">
                        CHAPTER {i + 1}
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white">{t.title}</h3>
                      <p className="mt-2 text-sm text-white/65">{t.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
