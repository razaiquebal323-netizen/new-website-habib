/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SIGNATURE_FRAGRANCE } from "../data";
import { Star, Shield, HelpCircle, ArrowRight } from "lucide-react";

interface HeroProps {
  onShopClick: () => void;
  onExploreNotesClick: () => void;
}

export function Hero({ onShopClick, onExploreNotesClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 brand-gradient-dark text-white overflow-hidden"
    >
      {/* Editorial Ambient Background Elements */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#b8860b]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-[500px] h-[500px] bg-[#2d1e16]/30 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[#2d1e16]/90 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Editorial Text Layer */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6 text-left">
          {/* Tagline Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#b8860b]/10 border border-[#b8860b]/20 rounded-full text-amber-200 text-[10px] uppercase tracking-[0.25em] font-medium font-sans">
            <Star className="w-3 h-3 fill-amber-300 animate-spin-slow" />
            <span>Signature Oriental Release</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95] text-stone-100 italic">
              Oud <br />
              <span className="font-normal font-sans not-italic tracking-[0.05em] text-amber-100 gold-gradient-text uppercase font-serif">
                Imperial
              </span>
            </h1>
            <p className="font-serif text-lg md:text-2xl text-amber-100/70 tracking-wide font-light italic mt-2">
              &ldquo;{SIGNATURE_FRAGRANCE.tagline}&rdquo;
            </p>
          </div>

          <p className="font-sans text-sm md:text-base text-stone-300/90 leading-relaxed font-light max-w-lg">
            {SIGNATURE_FRAGRANCE.description} Distilled in micro-batches with organic Indian Agarwood, sun-cured Taif roses, and rare deep-sea ambergris.
          </p>

          {/* Rating Proof Section */}
          <div className="flex items-center space-x-4 border-y border-stone-800/80 py-4 w-full max-w-md">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#b8860b]" />
              ))}
            </div>
            <div className="h-4 w-[1px] bg-stone-800" />
            <p className="font-sans text-[11px] uppercase tracking-widest text-stone-400">
              <span className="text-white font-bold">4.9 / 5</span> rating by Fragrance Connoisseurs
            </p>
          </div>

          {/* Elegant CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <button
              id="hero-buy-btn"
              onClick={onShopClick}
              className="px-8 py-4 bg-[#b8860b] hover:bg-[#9a6e09] text-white font-sans text-xs tracking-[0.3em] uppercase font-bold rounded-sm shadow-2xl hover:shadow-[#b8860b]/10 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Shop the Scent</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              id="hero-notes-btn"
              onClick={onExploreNotesClick}
              className="px-8 py-4 border border-stone-700 hover:border-[#b8860b] text-stone-350 hover:text-[#b8860b] bg-stone-900/60 hover:bg-stone-900 font-sans text-xs tracking-[0.3em] uppercase font-semibold rounded-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
            >
              Explore Scent Notes
            </button>
          </div>

          {/* Bullet trust seals */}
          <div className="flex items-center space-x-6 text-stone-500 pt-2 text-[10px] uppercase tracking-widest font-sans">
            <div className="flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-[#b8860b]" />
              <span>100% Handcrafted</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-[#b8860b]" />
              <span>Sustainably Sourced</span>
            </div>
          </div>
        </div>

        {/* Breathtaking Perfume Bottle Asset with Glass Pedestal */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative mt-6 lg:mt-0">
          {/* Aesthetic Ring Halo */}
          <div className="absolute w-[360px] h-[360px] md:w-[480px] md:h-[480px] border border-[#b8860b]/10 rounded-full animate-pulse z-0" />
          <div className="absolute w-[240px] h-[240px] md:w-[320px] md:h-[320px] border border-[#b8860b]/5 rounded-full z-0" />

          {/* The Bottle Frame */}
          <div className="relative z-10 w-full max-w-[320px] md:max-w-[420px] bg-gradient-to-b from-stone-900 to-stone-950 p-6 rounded-2xl border border-[#b8860b]/20 shadow-[0_30px_100px_rgba(0,0,0,0.8)] sm:p-8">
            {/* Soft ambient lighting top glow inside the card container */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#b8860b]/15 to-transparent rounded-t-2xl z-0" />
            
            <div className="relative z-10 space-y-4">
              {/* Product Card Header */}
              <div className="flex justify-between items-center text-stone-400 text-[10px] uppercase tracking-widest font-sans border-b border-stone-800/60 pb-3">
                <span>Shah Habib Parfums</span>
                <span className="text-[#b8860b] font-semibold font-mono">EXTRAIT DE PARFUM</span>
              </div>

              {/* Spectacular high-end actual generated image asset */}
              <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-stone-900 border border-stone-800 relative group">
                <img
                  src={SIGNATURE_FRAGRANCE.image}
                  alt="Shah Habib Oud Imperial Perfume Bottle"
                  className="w-full h-full object-cover transform duration-[2.5s] hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Vintage overlay details */}
                <div className="absolute bottom-3 left-3 bg-stone-950/90 text-[#b8860b] px-3 py-1 text-[8px] uppercase tracking-widest border border-[#b8860b]/30 font-bold">
                  Distillation #481
                </div>
              </div>

              {/* Mini Notes Carousel Overview */}
              <div className="flex justify-between items-center bg-stone-950/60 p-3 rounded-lg border border-stone-900">
                <div className="text-left">
                  <p className="font-sans text-[8px] uppercase tracking-widest text-stone-500">Signature Key Note</p>
                  <p className="font-serif text-sm text-stone-200">Wild Assam Oud</p>
                </div>
                <div className="font-serif text-right text-stone-300 italic text-xs">
                  Rich, Smoky, Velvet sillage
                </div>
              </div>
            </div>
          </div>

          {/* Travertine Slab Floor Reflection Detail */}
          <div className="absolute bottom-[-16px] w-[80%] h-4 bg-[#b8860b]/5 rounded-full blur-xl z-0" />
        </div>
      </div>
    </section>
  );
}
