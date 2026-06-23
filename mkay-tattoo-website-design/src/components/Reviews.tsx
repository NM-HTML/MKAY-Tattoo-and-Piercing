import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { ASSETS } from "../data/assets";

export default function Reviews() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % ASSETS.reviews.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="reviews" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#0a0a0c] to-[#050506]" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.18), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff0a3c]"
          >
            // 07 — TESTIMONIALS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-display font-black text-5xl md:text-7xl tracking-tight leading-[0.95]"
          >
            Words From <span className="serif-accent font-normal text-white/60">The Canvas.</span>
          </motion.h2>
        </div>

        <div className="relative h-[420px] md:h-[360px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="absolute inset-0 glass-strong rounded-3xl p-10 md:p-14 flex flex-col justify-between overflow-hidden"
            >
              <Quote size={54} className="absolute top-6 right-6 text-[#ff0a3c]/20" />
              <div
                aria-hidden
                className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-[#ff0a3c]/20 blur-3xl"
              />

              <div className="relative">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: ASSETS.reviews[idx].rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-[#ff0a3c] fill-[#ff0a3c]" />
                  ))}
                </div>
                <p className="font-display text-2xl md:text-4xl text-white leading-snug font-light">
                  "{ASSETS.reviews[idx].text}"
                </p>
              </div>

              <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <div className="font-display text-xl font-bold text-white">
                    {ASSETS.reviews[idx].name}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.25em] text-white/50 mt-1">
                    {ASSETS.reviews[idx].tag.toUpperCase()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] tracking-widest text-white/40">
                    {String(idx + 1).padStart(2, "0")} / {String(ASSETS.reviews.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {ASSETS.reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-1 rounded-full transition-all ${
                i === idx ? "w-10 bg-gradient-to-r from-[#ff0a3c] to-[#a855f7]" : "w-6 bg-white/20"
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
