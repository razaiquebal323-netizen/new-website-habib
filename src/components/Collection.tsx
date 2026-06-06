/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FragranceProduct } from "../types";
import { LUXURY_COLLECTION } from "../data";
import { Star, Flame, Sparkles, Sun, Trees, Flower, Heart, HelpCircle, ShoppingCart } from "lucide-react";

interface CollectionProps {
  onSelectPerfume: (perfumeId: string, sizeName: string) => void;
}

export function Collection({ onSelectPerfume }: CollectionProps) {
  const [selectedId, setSelectedId] = useState<string>("oud-imperial");

  const currentPerfume = LUXURY_COLLECTION.find((p) => p.id === selectedId) || LUXURY_COLLECTION[0];

  // Helper function to map string representations to Lucide icons
  const getNoteIcon = (iconName: string) => {
    switch (iconName) {
      case "Sun":
        return <Sun className="w-5 h-5 text-[#b8860b]" />;
      case "Flower":
        return <Flower className="w-5 h-5 text-[#b8860b]" />;
      case "Flame":
        return <Flame className="w-5 h-5 text-[#b8860b]" />;
      case "Trees":
        return <Trees className="w-5 h-5 text-[#b8860b]" />;
      case "Heart":
        return <Heart className="w-5 h-5 text-[#b8860b]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#b8860b]" />;
    }
  };

  return (
    <section id="collection" className="py-24 brand-gradient-dark text-white relative">
      {/* Editorial Decorative Details */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#b8860b]/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#b8860b] font-semibold">
            The Haute Collection
          </p>
          <h2 className="font-serif text-3xl md:text-5xl leading-tight font-light">
            Scent Symphony & <span className="italic font-normal gold-gradient-text">Botanical Notes</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-[#b8860b] mx-auto mt-4" />
          <p className="font-sans text-xs md:text-sm text-stone-350 leading-relaxed max-w-xl mx-auto py-2">
            Select a signature creation below. Dynamically browse its raw ingredients across different evaporation phases on the skin.
          </p>
        </div>

        {/* Perfume Selection Tab Rails */}
        <div className="flex justify-center border-b border-[#2d1e16] max-w-2xl mx-auto mb-12 overflow-x-auto whitespace-nowrap gap-2 pb-1.5 md:gap-4 Scrollbar-hide">
          {LUXURY_COLLECTION.map((perfume) => {
            const isActive = perfume.id === selectedId;
            return (
              <button
                key={perfume.id}
                id={`perfume-tab-${perfume.id}`}
                onClick={() => setSelectedId(perfume.id)}
                className={`px-5 py-3 font-sans text-xs tracking-widest uppercase font-semibold transition-all duration-300 relative ${
                  isActive ? "text-[#b8860b]" : "text-stone-400 hover:text-stone-200"
                }`}
              >
                {perfume.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#b8860b] shadow-[0_0_12px_rgba(184,134,11,0.5)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Main interactive segment splits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-6">
          
          {/* Active Perfume Card Presentation (Left column) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-stone-950 p-6 md:p-8 rounded-xl border border-stone-850 shadow-2xl relative">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-[#b8860b]/15 text-[#b8860b] text-[9px] uppercase tracking-[0.2em] border-bl border-stone-850 rounded-tr-xl font-bold">
              {currentPerfume.category}
            </div>

            <div className="space-y-6">
              {/* Image box frame */}
              <div className="aspect-[4/3] rounded-lg bg-stone-900 overflow-hidden relative border border-stone-800 shadow-inner group">
                <img
                  src={currentPerfume.image}
                  alt={currentPerfume.name}
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual texture filter */}
                <div className="absolute inset-0 bg-stone-950/20 mix-blend-overlay" />
              </div>

              {/* Title Header */}
              <div className="text-left space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="font-serif text-2xl tracking-wide font-normal">{currentPerfume.name}</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#b8860b] text-[#b8860b]" />
                    ))}
                  </div>
                </div>
                <p className="font-serif text-sm tracking-wide text-amber-200/80 italic">&ldquo;{currentPerfume.tagline}&rdquo;</p>
                <div className="h-[1px] w-full bg-stone-800/60 my-3" />
                <p className="font-sans text-xs text-stone-300 leading-relaxed font-light">{currentPerfume.story}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {currentPerfume.tags.map((tag, idx) => (
                  <span key={idx} className="font-sans text-[9px] tracking-wider uppercase bg-stone-900 border border-stone-800 text-stone-400 px-2.5 py-1 rounded-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Bottling Sizes with Instant CTAs */}
            <div className="mt-8 pt-6 border-t border-stone-850 text-left">
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#b8860b] mb-3 font-semibold">Available Measures</p>
              <div className="grid grid-cols-2 gap-3">
                {currentPerfume.sizes.map((sz, idx) => (
                  <button
                    key={idx}
                    id={`select-btn-${currentPerfume.id}-${sz.size.replace(" ", "")}`}
                    onClick={() => onSelectPerfume(currentPerfume.id, sz.size)}
                    className="p-3 bg-stone-900 hover:bg-[#b8860b]/10 hover:border-[#b8860b]/45 border border-stone-800/80 rounded-md transition-all duration-300 text-left flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="font-sans text-xs font-semibold text-stone-200 group-hover:text-amber-200">{sz.size}</span>
                      <span className={`text-[8px] px-1.5 py-0.5 uppercase tracking-wide font-semibold rounded-sm font-sans ${
                        sz.availability === "In Stock" 
                        ? "bg-emerald-950 text-emerald-400 border border-emerald-900/40"
                        : sz.availability === "Low Stock"
                        ? "bg-amber-950 text-amber-400 border border-amber-900/45"
                        : "bg-stone-800 text-stone-400"
                      }`}>
                        {sz.availability}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="font-serif text-sm font-bold text-[#b8860b]">${sz.price}</span>
                      <span className="font-sans text-[9px] uppercase tracking-widest text-stone-400 group-hover:text-[#b8860b] flex items-center gap-1">
                        Select <ShoppingCart className="w-3 h-3 text-[#b8860b]" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic Aromas & Notes symphony Timeline (Right columns) */}
          <div id="notes" className="lg:col-span-7 flex flex-col justify-between space-y-8">
            
            {/* Note category 1: Top Notes */}
            <div className="bg-stone-950 p-6 md:p-8 rounded-xl border border-stone-850 shadow-lg text-left relative overflow-hidden group">
              {/* Background gradient hint */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#b8860b] to-[#9a6e09]" />
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-stone-900">
                  <div>
                    <span className="font-sans text-[10px] tracking-widest uppercase text-[#b8860b] font-bold">Phase I</span>
                    <h3 className="font-serif text-xl font-medium tracking-wide text-stone-100">Top Notes / Refractive Veil</h3>
                  </div>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-stone-400 bg-stone-900 px-3 py-1 rounded-full">
                    Sustains ~15-30 Minutes
                  </span>
                </div>
                <p className="font-sans text-xs text-stone-400 leading-relaxed font-light">
                  The initial dispersion upon spraying. Bright, light, and highly volatile oils crafted to capture the imagination with instant clarity and magnetic presence.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {currentPerfume.topNotes.map((note, idx) => (
                    <div key={idx} className="p-4 bg-stone-950 border border-stone-900 rounded-lg flex items-start gap-3.5 hover:border-[#b8860b]/20 transition-colors">
                      <div className="p-2.5 bg-[#b8860b]/12 rounded-lg">
                        {getNoteIcon(note.icon)}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif text-md font-semibold text-stone-250">{note.name}</h4>
                        <p className="font-sans text-xs text-stone-500 leading-relaxed font-light">{note.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Note category 2: Heart Notes */}
            <div className="bg-stone-950 p-6 md:p-8 rounded-xl border border-stone-850 shadow-lg text-left relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#b8860b] to-amber-700" />
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-stone-900">
                  <div>
                    <span className="font-sans text-[10px] tracking-widest uppercase text-[#b8860b] font-bold">Phase II</span>
                    <h3 className="font-serif text-xl font-medium tracking-wide text-stone-100">Heart Notes / The Soul Core</h3>
                  </div>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-stone-400 bg-stone-900 px-3 py-1 rounded-full">
                    Sustains ~2-4 Hours
                  </span>
                </div>
                <p className="font-sans text-xs text-stone-400 leading-relaxed font-light">
                  The heart of the fragrance. Smooth, comforting, and well-rounded notes that develop as the top notes fade, defining the character and essence of the perfume.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {currentPerfume.heartNotes.map((note, idx) => (
                    <div key={idx} className="p-4 bg-stone-950 border border-stone-900 rounded-lg flex items-start gap-3.5 hover:border-[#b8860b]/20 transition-colors">
                      <div className="p-2.5 bg-[#b8860b]/12 rounded-lg">
                        {getNoteIcon(note.icon)}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif text-md font-semibold text-stone-250">{note.name}</h4>
                        <p className="font-sans text-xs text-stone-500 leading-relaxed font-light">{note.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Note category 3: Base Notes */}
            <div className="bg-stone-950 p-6 md:p-8 rounded-xl border border-stone-850 shadow-lg text-left relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-amber-700 to-[#2d1e16]" />
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-stone-900">
                  <div>
                    <span className="font-sans text-[10px] tracking-widest uppercase text-[#b8860b] font-bold">Phase III</span>
                    <h3 className="font-serif text-xl font-medium tracking-wide text-stone-100">Base Notes / Dynamic Sillage</h3>
                  </div>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-stone-400 bg-stone-900 px-3 py-1 rounded-full">
                    Sustains ~8-24+ Hours
                  </span>
                </div>
                <p className="font-sans text-xs text-stone-400 leading-relaxed font-light">
                  The long-lasting foundation of the blend. Heavy, resinous oils and rich woods of high molecular weight that bond deeply with the wearer's unique pheromones.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {currentPerfume.baseNotes.map((note, idx) => (
                    <div key={idx} className="p-4 bg-stone-950 border border-stone-900 rounded-lg flex flex-col items-start gap-3 hover:border-[#b8860b]/20 transition-colors">
                      <div className="p-2 bg-[#b8860b]/12 rounded-lg">
                        {getNoteIcon(note.icon)}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif text-sm font-semibold text-stone-250">{note.name}</h4>
                        <p className="font-sans text-[11px] text-stone-500 leading-relaxed font-light">{note.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
