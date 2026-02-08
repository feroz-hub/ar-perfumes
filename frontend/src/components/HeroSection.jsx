import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { brandInfo } from "../data/mock";

export const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0B0B0B]">
      {/* Fog layers */}
      <div className="absolute inset-0">
        <div className="fog-layer fog-1" />
        <div className="fog-layer fog-2" />
        <div className="fog-layer fog-3" />
      </div>

      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,162,77,0.06)_0%,_transparent_60%)]" />

      {/* Decorative corner lines */}
      <div className="absolute top-32 left-10 md:left-20 w-px h-24 bg-gradient-to-b from-transparent via-[#C9A24D]/20 to-transparent" />
      <div className="absolute bottom-32 right-10 md:right-20 w-px h-24 bg-gradient-to-b from-transparent via-[#C9A24D]/20 to-transparent" />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-3xl px-6">
        {/* Luxury label */}
        <div
          className={`mb-10 transition-all duration-[2000ms] ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-[#C9A24D]/60 text-[11px] tracking-[0.6em] uppercase font-inter">
            — Luxury Perfumes —
          </span>
        </div>

        {/* Brand Name */}
        <h1
          className={`font-playfair text-[#C9A24D] text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[0.15em] mb-10 transition-all duration-[2000ms] delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {brandInfo.name}
        </h1>

        {/* Gold line */}
        <div
          className={`mx-auto mb-10 transition-all duration-[2000ms] delay-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="gold-line mx-auto" />
        </div>

        {/* Headline */}
        <h2
          className={`font-playfair text-[#f5f0e8] text-2xl sm:text-3xl md:text-4xl font-normal mb-5 transition-all duration-[2000ms] delay-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {brandInfo.tagline}
        </h2>

        {/* Subheadline */}
        <p
          className={`text-[#f5f0e8]/50 text-base md:text-lg tracking-wide mb-14 font-inter font-light transition-all duration-[2000ms] delay-[900ms] ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {brandInfo.subtitle}
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center transition-all duration-[2000ms] delay-[1100ms] ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link
            to="/collection"
            className="btn-gold group inline-flex items-center justify-center gap-3 border border-[#C9A24D] text-[#C9A24D] px-10 py-4 text-[13px] tracking-[0.2em] uppercase font-inter font-medium hover:bg-[#C9A24D] hover:text-[#0B0B0B] transition-colors duration-300"
          >
            Explore Collection
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link
            to="/collection"
            className="inline-flex items-center justify-center border border-[#f5f0e8]/15 text-[#f5f0e8]/50 px-10 py-4 text-[13px] tracking-[0.2em] uppercase font-inter hover:border-[#C9A24D]/40 hover:text-[#C9A24D]/80 transition-all duration-300"
          >
            Luxury Gift Sets
          </Link>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0B0B0B] to-transparent" />

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-[2000ms] delay-[1500ms] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-[#f5f0e8]/20 text-[10px] tracking-[0.3em] uppercase font-inter">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[#C9A24D]/30 to-transparent" />
      </div>
    </section>
  );
};
