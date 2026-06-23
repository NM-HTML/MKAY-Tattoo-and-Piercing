import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setPct((p) => {
        const next = p + Math.random() * 11 + 4;
        if (next >= 100) {
          clearInterval(id);
          setTimeout(onComplete, 450);
          return 100;
        }
        return next;
      });
    }, 80);
    return () => clearInterval(id);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        exit={{ opacity: 0, y: -40 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050506]"
      >
        {/* Grid */}
        <div className="absolute inset-0 grid-overlay opacity-40" />
        {/* Noise */}
        <div className="absolute inset-0 grain pointer-events-none" />

        {/* Needle bars */}
        <div className="flex items-end gap-[6px] h-16 mb-8">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="needle-bar w-[3px] bg-gradient-to-t from-[#ff0a3c] via-[#a855f7] to-[#00d4ff] rounded-full"
              style={{
                height: "64px",
                animationDelay: `${i * 0.08}s`,
              }}
            />
          ))}
        </div>

        {/* Brand */}
        <div className="relative">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-chrome font-display">
            MKAY <span className="text-gradient-neon">3.0</span>
          </h1>
          <p className="serif-accent text-center text-sm md:text-base text-white/50 mt-2 tracking-[0.3em]">
            INK · YOUR · IDENTITY
          </p>
        </div>

        {/* Progress */}
        <div className="mt-10 w-[260px] md:w-[340px]">
          <div className="flex justify-between text-[10px] font-mono tracking-widest text-white/50 mb-2">
            <span>INITIALIZING STUDIO</span>
            <span>{pct.toFixed(0)}%</span>
          </div>
          <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-gradient-to-r from-[#ff0a3c] via-[#a855f7] to-[#00d4ff]"
              animate={{ width: `${pct}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Corner markers */}
        <div className="absolute top-6 left-6 font-mono text-[10px] tracking-widest text-white/30">
          // MKAY.STUDIO/LOADER
        </div>
        <div className="absolute bottom-6 right-6 font-mono text-[10px] tracking-widest text-white/30">
          MODIMOLLE · ZA · 2026
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
