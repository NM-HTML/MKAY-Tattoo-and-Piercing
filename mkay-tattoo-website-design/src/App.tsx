import { useState, useEffect } from "react";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import Artists from "./components/Artists";
import Portfolio from "./components/Portfolio";
import WhyUs from "./components/WhyUs";
import Pricing from "./components/Pricing";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  // Lock scroll while loader is visible
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [loading]);

  return (
    <div className="min-h-screen bg-[#050506] text-white antialiased selection:bg-[#ff0a3c] selection:text-[#050506]">
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Ambient neon particles (pure CSS) */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-2 h-2 rounded-full bg-[#ff0a3c] blur-[1px] opacity-40 float-y" />
        <div className="absolute top-[50%] right-[15%] w-1.5 h-1.5 rounded-full bg-[#a855f7] blur-[1px] opacity-50 float-y" style={{ animationDelay: "1.2s" }} />
        <div className="absolute top-[75%] left-[30%] w-1 h-1 rounded-full bg-[#00d4ff] blur-[1px] opacity-60 float-y" style={{ animationDelay: "2.4s" }} />
        <div className="absolute top-[10%] right-[40%] w-2 h-2 rounded-full bg-[#ff0a3c] blur-[1px] opacity-30 float-y" style={{ animationDelay: "3.6s" }} />
        <div className="absolute top-[40%] left-[60%] w-1.5 h-1.5 rounded-full bg-[#a855f7] blur-[1px] opacity-40 float-y" style={{ animationDelay: "0.8s" }} />
      </div>

      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Services />
          <Artists />
          <Portfolio />
          <WhyUs />
          <Pricing />
          <Reviews />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
