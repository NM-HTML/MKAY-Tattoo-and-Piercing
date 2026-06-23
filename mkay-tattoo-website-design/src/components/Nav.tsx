import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#artists", label: "Artists" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <div className={`mx-auto max-w-7xl px-4 md:px-8 transition-all duration-500 ${scrolled ? "" : ""}`}>
          <div
            className={`glass-strong rounded-2xl px-5 md:px-8 py-3 flex items-center justify-between transition-all duration-500 ${
              scrolled ? "shadow-[0_20px_60px_-20px_rgba(255,10,60,0.25)]" : ""
            }`}
          >
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#ff0a3c] via-[#a855f7] to-[#00d4ff] flex items-center justify-center">
                  <span className="font-display font-black text-sm text-[#050506]">M</span>
                </div>
                <div className="absolute inset-0 rounded-lg blur-md bg-gradient-to-br from-[#ff0a3c] to-[#a855f7] opacity-60 group-hover:opacity-100 transition -z-10" />
              </div>
              <div className="leading-none">
                <div className="font-display font-bold text-lg tracking-tight text-white">
                  MKAY <span className="text-gradient-neon">3.0</span>
                </div>
                <div className="font-mono text-[9px] tracking-[0.25em] text-white/40 mt-0.5">
                  TATTOO · PIERCING · 3.0
                </div>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-8">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="nav-link text-[13px] font-medium tracking-wider text-white/75 hover:text-white transition"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="hidden md:inline-flex btn-premium text-[11px] py-2.5 px-5"
              >
                Book Session
              </a>
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden w-10 h-10 grid place-items-center rounded-lg border border-white/10 text-white"
                aria-label="Menu"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Scroll progress */}
          <motion.div
            style={{ width: progressWidth }}
            className="mt-1 h-[2px] bg-gradient-to-r from-[#ff0a3c] via-[#a855f7] to-[#00d4ff] rounded-full"
          />
        </div>

        {/* Mobile panel */}
        <motion.div
          initial={false}
          animate={{ opacity: open ? 1 : 0, y: open ? 0 : -20 }}
          className={`lg:hidden mt-2 mx-4 md:mx-8 glass-strong rounded-2xl overflow-hidden transition-all ${
            open ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="flex flex-col p-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 px-3 text-sm tracking-wider text-white/80 hover:text-white border-b border-white/5 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-3 btn-premium text-[11px] py-3">
              Book Session
            </a>
          </div>
        </motion.div>
      </motion.header>
    </>
  );
}
