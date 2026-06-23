import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "Tattoo", date: "", message: "" });
  const [sent, setSent] = useState(false);

  const hours = [
    { day: "Mon – Fri", time: "10:00 – 20:00" },
    { day: "Saturday", time: "10:00 – 22:00" },
    { day: "Sunday", time: "By Appointment" },
  ];

  return (
    <section id="contact" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#0a0a0c] to-[#050506]" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ff0a3c]/50 to-transparent" />
      <div
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-70"
        style={{ background: "radial-gradient(circle, rgba(255,10,60,0.25), rgba(168,85,247,0.15), transparent 60%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff0a3c]"
          >
            // 08 — BOOK YOUR SESSION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-display font-black text-5xl md:text-7xl tracking-tight leading-[0.95]"
          >
            Wear Your <span className="text-gradient-neon">Story.</span>
          </motion.h2>
          <p className="mt-6 text-white/60">
            Walk-ins welcome for piercings. Tattoos by appointment. Let's build
            something unforgettable.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left: Info + Map */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-7"
            >
              <div className="font-mono text-[10px] tracking-[0.3em] text-[#ff0a3c] mb-4">
                CONTACT DIRECT
              </div>
              <a
                href="tel:+27000000000"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff0a3c]/20 to-[#a855f7]/20 border border-white/10 grid place-items-center group-hover:scale-110 transition">
                  <Phone size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.25em] text-white/50">CALL US</div>
                  <div className="font-display text-xl text-white">+27 00 000 0000</div>
                </div>
              </a>

              <a
                href="https://wa.me/27000000000"
                className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-full py-4 bg-[#25D366] text-white font-semibold tracking-[0.15em] uppercase text-xs hover:bg-[#1ebe57] transition"
              >
                <MessageCircle size={16} /> WhatsApp Booking
              </a>

              <a
                href="tel:+27000000000"
                className="mt-3 inline-flex w-full items-center justify-center gap-3 rounded-full py-4 border border-white/15 text-white/85 font-semibold tracking-[0.15em] uppercase text-xs hover:border-[#ff0a3c]/50 transition"
              >
                <Phone size={16} /> Call Now
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-7"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff0a3c]/20 to-[#a855f7]/20 border border-white/10 grid place-items-center shrink-0">
                  <MapPin size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.25em] text-white/50">FIND THE STUDIO</div>
                  <div className="mt-1 font-display text-lg text-white">
                    Nelson Mandela Dr,
                    <br />
                    Modimolle, South Africa
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-5 relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #0a0a0c 0%, #1a1a1f 50%, #0a0a0c 100%)",
                  }}
                />
                <div className="absolute inset-0 grid-overlay opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-[#ff0a3c]/40 blur-xl pulse-glow" />
                    <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#ff0a3c] to-[#a855f7] grid place-items-center">
                      <MapPin size={22} className="text-white" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between glass-strong rounded-lg px-3 py-2">
                  <span className="font-mono text-[10px] tracking-widest text-white/70">MODIMOLLE · ZA</span>
                  <span className="font-mono text-[10px] tracking-widest text-[#ff0a3c]">OPEN NOW</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-7"
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock size={16} className="text-[#ff0a3c]" />
                <div className="font-mono text-[10px] tracking-[0.3em] text-[#ff0a3c]">
                  STUDIO HOURS
                </div>
              </div>
              <div className="divide-y divide-white/5">
                {hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between py-3">
                    <span className="text-sm text-white/80">{h.day}</span>
                    <span className="font-mono text-xs text-white/60">{h.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative glass-strong rounded-2xl p-8 md:p-10 overflow-hidden"
          >
            <div
              className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-30"
              style={{ background: "radial-gradient(circle, #ff0a3c, transparent 60%)" }}
            />

            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="font-mono text-[10px] tracking-[0.3em] text-[#ff0a3c]">
                  BOOKING FORM
                </div>
                <div className="font-mono text-[10px] tracking-widest text-white/40">
                  / MKAY/3.0/BOOK
                </div>
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                Reserve Your <span className="serif-accent">Chair.</span>
              </h3>

              {!sent ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="grid md:grid-cols-2 gap-4"
                >
                  <Field label="Full Name">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input"
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Phone / WhatsApp">
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="input"
                      placeholder="+27 00 000 0000"
                    />
                  </Field>
                  <Field label="Service">
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="input"
                    >
                      <option>Tattoo — Realism</option>
                      <option>Tattoo — Fine Line</option>
                      <option>Tattoo — Blackwork</option>
                      <option>Tattoo — Tribal / African</option>
                      <option>Tattoo — Custom</option>
                      <option>Piercing — Ear</option>
                      <option>Piercing — Nose / Septum</option>
                      <option>Piercing — Advanced</option>
                    </select>
                  </Field>
                  <Field label="Preferred Date">
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="input"
                    />
                  </Field>
                  <div className="md:col-span-2">
                    <Field label="Tell Us Your Vision">
                      <textarea
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="input resize-none"
                        placeholder="Describe your concept, size, placement, references..."
                      />
                    </Field>
                  </div>
                  <div className="md:col-span-2 flex flex-wrap gap-4 items-center justify-between pt-2">
                    <p className="text-xs text-white/45 max-w-md">
                      By submitting, you agree to be contacted about your booking. We reply within 24 hours.
                    </p>
                    <button type="submit" className="btn-premium">
                      <Send size={14} /> Send Request
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-16 text-center"
                >
                  <div className="inline-flex w-20 h-20 rounded-full bg-gradient-to-br from-[#ff0a3c] to-[#a855f7] items-center justify-center glow-red mb-6">
                    <span className="font-display text-3xl font-black text-white">✓</span>
                  </div>
                  <h4 className="font-display text-3xl font-bold text-white">
                    Request Received.
                  </h4>
                  <p className="mt-3 text-white/60 max-w-md mx-auto">
                    A MKAY artist will reach out within 24 hours to confirm your
                    consultation and finalize the vision.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", phone: "", service: "Tattoo", date: "", message: "" });
                    }}
                    className="btn-ghost mt-8"
                  >
                    Send Another
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: rgba(10, 10, 14, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #fff;
          padding: 0.95rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
          font-family: inherit;
          transition: all 0.3s ease;
          outline: none;
        }
        .input:focus {
          border-color: rgba(255, 10, 60, 0.5);
          box-shadow: 0 0 0 3px rgba(255, 10, 60, 0.12);
        }
        .input::placeholder { color: rgba(255,255,255,0.3); }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] tracking-[0.25em] text-white/50 mb-2 block">
        {label.toUpperCase()}
      </span>
      {children}
    </label>
  );
}
