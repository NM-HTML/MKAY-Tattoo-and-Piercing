import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { ASSETS } from "../data/assets";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.55 }}
          transition={{ duration: 2.4, ease: [0.2, 0.8, 0.2, 1] }}
          src={ASSETS.heroBg}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Smoke layers */}
      <div
        aria-hidden
        className="absolute inset-0 smoke-drift opacity-60"
        style={{
          background:
            "radial-gradient(800px 400px at 20% 30%, rgba(255,10,60,0.25), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 smoke-drift-slow opacity-60"
        style={{
          background:
            "radial-gradient(700px 400px at 80% 70%, rgba(168,85,247,0.28), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(600px 300px at 50% 90%, rgba(0,212,255,0.18), transparent 60%)",
        }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-40" />

      {/* Vignette / darkening */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050506]/80 via-[#050506]/40 to-[#050506]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050506]/80 via-transparent to-[#050506]/80" />

      {/* Floating 3D-ish tattoo needle */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="absolute right-[6%] top-1/2 -translate-y-1/2 hidden md:block pointer-events-none float-y"
      >
        <div className="relative w-56 h-56">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ff0a3c]/30 to-[#a855f7]/20 blur-2xl pulse-glow" />
          <svg viewBox="0 0 200 200" className="absolute inset-0 spin-slow">
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff0a3c" />
                <stop offset="100%" stopColor="#00d4ff" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="96" fill="none" stroke="url(#g1)" strokeWidth="0.6" strokeDasharray="2 4" />
            <circle cx="100" cy="100" r="76" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <div className="font-mono text-[10px] tracking-[0.4em] text-white/50">EVOLUTION</div>
              <div className="font-display text-5xl font-black text-chrome mt-1">3.0</div>
              <div className="font-mono text-[10px] tracking-[0.3em] text-[#ff0a3c] mt-2">ACTIVE</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8 pt-40 pb-24 md:pt-48 md:pb-32">
        {/* Top eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-[#ff0a3c] animate-ping" />
            <span className="relative w-2 h-2 rounded-full bg-[#ff0a3c]" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.35em] text-white/70">
            MODIMOLLE · NELSON MANDELA DR · EST. 2020 / EVOLVED 3.0
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-display font-black text-white leading-[0.9] tracking-tight text-[15vw] md:text-[9.5vw] lg:text-[8rem] max-w-6xl">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="block"
          >
            INK YOUR
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="block"
          >
            <span
              className="glitch-wrap text-gradient-neon"
              data-text="IDENTITY."
            >
              IDENTITY.
            </span>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="block serif-accent font-normal text-[10vw] md:text-[5.5vw] lg:text-[5rem] text-white/80 mt-2"
          >
            own your skin.
          </motion.span>
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 max-w-2xl text-white/70 text-base md:text-lg leading-relaxed"
        >
          MKAY 3.0 is not just a tattoo and piercing studio — it's a
          transformation lab for self-expression, precision art, and fearless
          identity.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#contact" className="btn-premium">
            <Sparkles size={15} /> Book Appointment
          </a>
          <a href="#portfolio" className="btn-ghost">
            View Portfolio <ArrowRight size={15} />
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl"
        >
          {[
            "Sterile & Hygienic Studio",
            "Professional Artists",
            "Custom Designs Only",
            "Since 3.0 Evolution",
          ].map((t, i) => (
            <div
              key={i}
              className="glass rounded-xl px-4 py-3 flex items-center gap-2 hover:border-[#ff0a3c]/40 transition"
            >
              <div className="w-5 h-5 grid place-items-center rounded-md bg-[#ff0a3c]/15 text-[#ff0a3c] text-[11px] font-bold">
                ✓
              </div>
              <span className="text-[11px] md:text-xs font-medium tracking-wide text-white/80">
                {t}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-[0.35em] text-white/50">
          SCROLL ↓
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/60 to-transparent" />
      </motion.div>
    </section>
  );
}
