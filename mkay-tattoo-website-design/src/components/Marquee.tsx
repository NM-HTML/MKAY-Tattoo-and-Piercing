export default function Marquee() {
  const words = [
    "INK YOUR IDENTITY",
    "OWN YOUR SKIN",
    "CUSTOM · BUILT",
    "STERILE · SAFE",
    "PREMIUM · ART",
    "MKAY · 3.0",
    "MODIMOLLE · ZA",
    "UNDERGROUND · LUXURY",
  ];
  const line = [...words, ...words];
  return (
    <div className="relative py-6 border-y border-white/5 bg-[#07070a] overflow-hidden">
      <div className="flex whitespace-nowrap marquee-track">
        {line.map((w, i) => (
          <div key={i} className="flex items-center gap-8 pr-8">
            <span className="font-display text-3xl md:text-5xl font-black tracking-tight text-white/10 hover:text-white transition">
              {w}
            </span>
            <span className="w-2 h-2 rounded-full bg-gradient-to-br from-[#ff0a3c] to-[#a855f7]" />
          </div>
        ))}
      </div>
    </div>
  );
}
