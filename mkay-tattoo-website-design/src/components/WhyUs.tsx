import { motion } from "framer-motion";
import { Shield, Palette, Award, Crown, Lock, Zap } from "lucide-react";

const REASONS = [
  { icon: Shield, title: "Medical-Level Hygiene", text: "Autoclave-sterilized tools. Single-use needles. Hospital-grade protocol." },
  { icon: Palette, title: "One-of-One Designs", text: "No flash. No repeats. Every piece engineered for you alone." },
  { icon: Award, title: "Highly Skilled Artists", text: "5+ year average experience. International training. Specialized craft." },
  { icon: Crown, title: "Premium Client Experience", text: "Private consultation. Curated playlists. Champagne-level service." },
  { icon: Lock, title: "Strict Safety Standards", text: "Compliant. Transparent. Inspected. We welcome scrutiny." },
  { icon: Zap, title: "Fast Booking System", text: "WhatsApp → consultation → chair in as little as 72 hours." },
];

export default function WhyUs() {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#0a0a0c] to-[#050506]" />
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: "linear-gradient(90deg, transparent, #ff0a3c, transparent)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff0a3c]"
          >
            // 05 — WHY MKAY 3.0
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-display font-black text-5xl md:text-7xl tracking-tight leading-[0.95]"
          >
            Not a Shop.
            <br />
            <span className="serif-accent font-normal text-white/60">A Standard.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative glass rounded-2xl p-8 overflow-hidden hover:border-[#a855f7]/40 transition"
              >
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#a855f7]/0 group-hover:bg-[#a855f7]/25 blur-3xl transition-all duration-700" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#ff0a3c]/20 to-[#00d4ff]/20 border border-white/10 grid place-items-center group-hover:scale-110 transition-transform">
                    <Icon size={24} className="text-white" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">{r.title}</h3>
                  <p className="mt-3 text-sm text-white/60 leading-relaxed">{r.text}</p>
                  <div className="mt-5 font-mono text-[10px] tracking-[0.25em] text-[#ff0a3c]">
                    0{i + 1} / 06
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
