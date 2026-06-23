import { motion } from "framer-motion";
import { Flame, Minus, Mountain, Sparkles, Palette, Droplets, Gem, CircleDot, Triangle } from "lucide-react";

const TATTOOS = [
  { icon: Flame, name: "Realism Tattoos", desc: "Photographic portraits, wildlife, depth-driven pieces.", from: "R 2,800" },
  { icon: Minus, name: "Fine Line Tattoos", desc: "Delicate, architectural, whisper-thin precision work.", from: "R 1,200" },
  { icon: Mountain, name: "Tribal / African-Inspired", desc: "Heritage-rooted geometry and symbolic blackwork.", from: "R 2,200" },
  { icon: Sparkles, name: "Anime / Custom Designs", desc: "Storytelling, character-driven, vivid narrative ink.", from: "R 2,000" },
  { icon: Palette, name: "Blackwork & Shadow Art", desc: "Bold silhouettes, heavy contrast, timeless impact.", from: "R 2,400" },
];

const PIERCINGS = [
  { icon: CircleDot, name: "Ear Piercing (All Styles)", desc: "Lobe, helix, tragus, conch, daith, industrial.", from: "R 350" },
  { icon: Triangle, name: "Nose & Septum", desc: "Anatomically-aligned, premium titanium jewelry.", from: "R 450" },
  { icon: Gem, name: "Eyebrow & Lip Piercings", desc: "Monroe, labret, medusa, vertical — precision placed.", from: "R 400" },
  { icon: Droplets, name: "Advanced Body Piercings", desc: "Surface, microdermal, dermal anchor placements.", from: "R 800" },
];

function Card({ item, idx }: { item: any; idx: number }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.06 }}
      className="group relative glass rounded-2xl p-7 overflow-hidden hover:border-[#ff0a3c]/40 transition-all duration-500"
    >
      {/* hover glow */}
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#ff0a3c]/0 group-hover:bg-[#ff0a3c]/25 blur-3xl transition-all duration-700" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition shimmer-border rounded-2xl pointer-events-none" />

      <div className="relative">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff0a3c]/20 to-[#a855f7]/20 border border-white/10 grid place-items-center group-hover:scale-110 transition-transform">
          <Icon size={20} className="text-white" strokeWidth={1.5} />
        </div>
        <h3 className="mt-6 font-display text-xl font-bold text-white">{item.name}</h3>
        <p className="mt-2 text-sm text-white/60 leading-relaxed min-h-[3rem]">{item.desc}</p>
        <div className="mt-6 flex items-end justify-between border-t border-white/5 pt-4">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-white/40">STARTING FROM</div>
            <div className="font-display text-lg font-bold text-gradient-neon">{item.from}</div>
          </div>
          <a
            href="#contact"
            className="text-[11px] font-semibold tracking-[0.2em] text-white/70 hover:text-[#ff0a3c] transition"
          >
            BOOK →
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#0a0a0c] to-[#050506]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#a855f7]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff0a3c]"
          >
            // 02 — SERVICES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-display font-black text-5xl md:text-7xl tracking-tight leading-[0.95]"
          >
            Crafted For <span className="serif-accent font-normal text-white/60">The Bold.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-6 text-white/60 text-lg max-w-2xl"
          >
            From whisper-thin fine lines to heavy blackwork statements. From a
            single nostril stud to a fully curated ear project. Every service
            is premium, precision-engineered, one-of-one.
          </motion.p>
        </div>

        <div className="mt-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-[2px] bg-gradient-to-r from-[#ff0a3c] to-[#a855f7]" />
            <h3 className="font-mono text-[11px] tracking-[0.3em] text-white/70">
              TATTOO SERVICES
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TATTOOS.map((t, i) => (
              <Card key={t.name} item={t} idx={i} />
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-[2px] bg-gradient-to-r from-[#a855f7] to-[#00d4ff]" />
            <h3 className="font-mono text-[11px] tracking-[0.3em] text-white/70">
              PIERCING SERVICES
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PIERCINGS.map((p, i) => (
              <Card key={p.name} item={p} idx={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
