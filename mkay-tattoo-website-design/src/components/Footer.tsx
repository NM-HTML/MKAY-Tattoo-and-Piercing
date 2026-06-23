import { useState } from "react";

const IG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);
const FB = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">
    <path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.6-2 1.8-2H17V2.1C16.6 2 15.4 2 14.2 2 11.5 2 10 3.7 10 6.8V10H7v4h3v8h3z" />
  </svg>
);
const X = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zM17.083 19.77h1.833L7.063 4.13H5.1l11.983 15.64z" />
  </svg>
);

const LINKS = {
  studio: [
    { label: "About", href: "#about" },
    { label: "Artists", href: "#artists" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Pricing", href: "#pricing" },
  ],
  services: [
    { label: "Realism Tattoos", href: "#services" },
    { label: "Fine Line", href: "#services" },
    { label: "Piercings", href: "#services" },
    { label: "Custom Designs", href: "#services" },
  ],
  contact: [
    { label: "Nelson Mandela Dr, Modimolle", href: "#contact" },
    { label: "+27 00 000 0000", href: "tel:+27000000000" },
    { label: "WhatsApp", href: "https://wa.me/27000000000" },
    { label: "Book Session", href: "#contact" },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative mt-20 border-t border-white/5 overflow-hidden">
      {/* Glow bar */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ff0a3c]/60 to-transparent" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full opacity-40"
        style={{ background: "radial-gradient(ellipse, rgba(255,10,60,0.2), transparent 60%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8 py-20">
        <div className="grid md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#ff0a3c] via-[#a855f7] to-[#00d4ff] grid place-items-center">
                <span className="font-display font-black text-sm text-[#050506]">M</span>
              </div>
              <div>
                <div className="font-display font-bold text-xl tracking-tight text-white">
                  MKAY <span className="text-gradient-neon">3.0</span>
                </div>
                <div className="font-mono text-[9px] tracking-[0.25em] text-white/40">
                  TATTOO · PIERCING · 3.0
                </div>
              </div>
            </div>
            <p className="mt-6 font-display text-4xl md:text-5xl font-black leading-[0.95] text-white">
              Wear Your
              <br />
              <span className="serif-accent font-normal text-white/60">Story.</span>
            </p>
            <p className="mt-5 text-sm text-white/55 max-w-sm">
              Elite custom tattoos & precision piercings in Modimolle. Ink that
              lives. Art that breathes. Identity that's yours.
            </p>

            {/* Newsletter */}
            <div className="mt-8">
              <div className="font-mono text-[10px] tracking-[0.3em] text-[#ff0a3c] mb-3">
                JOIN THE INNER CIRCLE
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#ff0a3c]/50"
                />
                <button
                  type="submit"
                  className="btn-premium text-[11px] py-3 px-6"
                >
                  {subscribed ? "Subscribed ✓" : "Subscribe"}
                </button>
              </form>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <FooterCol title="Studio" links={LINKS.studio} />
            <FooterCol title="Services" links={LINKS.services} />
            <FooterCol title="Contact" links={LINKS.contact} />
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-[10px] tracking-[0.25em] text-white/40">
            © {new Date().getFullYear()} MKAY TATTOO & PIERCING 3.0 · ALL RIGHTS RESERVED
          </div>
          <div className="flex items-center gap-4">
            {[
              { icon: IG, label: "Instagram" },
              { icon: FB, label: "Facebook" },
              { icon: X, label: "X / Twitter" },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-10 h-10 rounded-full border border-white/10 grid place-items-center text-white/70 hover:text-white hover:border-[#ff0a3c]/50 hover:glow-red transition"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-[0.3em] text-[#ff0a3c] mb-4">
        {title.toUpperCase()}
      </div>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-sm text-white/65 hover:text-white transition"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
