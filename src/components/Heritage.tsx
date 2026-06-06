/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Trees, Microscope, Crown, Sparkles } from "lucide-react";

export function Heritage() {
  const values = [
    {
      icon: <Crown className="w-5 h-5 text-[#b8860b]" />,
      title: "Royal Indian Agarwood",
      text: "Sourced sustainably from aged Aquilaria forests in Assam. Our oud is cured and aged for 5 years to manifest dark, sweet leather undertones."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#b8860b]" />,
      title: "Hand-Hefted Dawn Harvest",
      text: "Delicate Damask rose petals are hand-plucked in Taif valleys precisely between 4 AM and 7 AM, preserving their purest honeyed dew before sunrise."
    },
    {
      icon: <Trees className="w-5 h-5 text-[#b8860b]" />,
      title: "Artisanal Alchemy Vaults",
      text: "Every bottle is weighted and sealed in copper-alembic maturing vaults in small numbered batches, ensuring optimal crystallization and sillage strength."
    }
  ];

  return (
    <section id="heritage" className="py-24 bg-[#f2ece4] border-y border-[#dcd0c0] relative overflow-hidden">
      {/* Decorative text watermark background */}
      <div className="absolute right-[-100px] top-[20%] text-[10rem] font-serif hover:text-stone-300 pointer-events-none opacity-[0.015] select-none uppercase tracking-[0.2em] italic font-bold">
        HABIB
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Ingredients Illustration column */}
        <div className="lg:col-span-5 relative order-2 lg:order-1">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#b8860b]/10 to-transparent rounded-lg transform rotate-2 z-0" />
          
          <div className="relative z-10 p-4 bg-[#fcfaf7] shadow-xl border border-[#e8dfd3] rounded-sm transform lg:-rotate-1 hover:rotate-0 transition-transform duration-700">
            {/* Real generated ingredients asset */}
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#f2ece4]">
              <img
                src="/src/assets/images/shah_habib_ingredients_1780753853551.png"
                alt="Rare ingredients of Shah Habib - Oud, Saffron, Amber"
                className="w-full h-full object-cover transform duration-1000 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Accent badge */}
            <div className="mt-4 flex justify-between items-center px-2">
              <div>
                <p className="font-serif text-sm font-semibold text-[#2d1e16]">The Raw Alchemy</p>
                <p className="font-sans text-[10px] text-stone-500 uppercase tracking-widest mt-0.5">Assam Oud, Saffron, Amber resin</p>
              </div>
              <span className="text-[10px] bg-[#f2ece4] text-[#b8860b] border border-[#e8dfd3] px-2.5 py-1 uppercase tracking-widest font-bold">
                100% Extract
              </span>
            </div>
          </div>

          {/* Floating detail tag */}
          <div className="absolute flex items-center -bottom-6 -right-6 md:scale-100 scale-90 bg-[#2d1e16] border border-[#b8860b]/20 text-white p-4 shadow-2xl z-25 max-w-xs">
            <span className="text-3xl text-[#b8860b] font-serif mr-3 italic font-semibold">5</span>
            <p className="font-sans text-[10px] tracking-wider text-stone-300 uppercase leading-normal">
              Years maturation of organic essential oils prior to bottling.
            </p>
          </div>
        </div>

        {/* Stories Narrative column */}
        <div className="lg:col-span-7 space-y-8 order-1 lg:order-2 text-left">
          <div className="space-y-3">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#b8860b] font-semibold">
              The Heritage of Shah Habib
            </p>
            <h2 className="font-serif text-3xl md:text-5xl tracking-normal text-[#2d1e16] font-light max-w-2xl">
              Distilled with <span className="italic text-[#b8860b] font-normal">Royal Reverence</span>
            </h2>
            <div className="w-16 h-[2.5px] bg-[#b8860b] mt-4 rounded-sm" />
          </div>

          <p className="font-sans text-[#2d1e16]/90 text-sm md:text-base leading-relaxed font-light">
            Shah Habib is guided by a singular, unyielding devotion: to craft liquid poetry from the earth's rarest organic treasures. We do not mass-produce; we sculpt. Our master perfumers combine legacy copper-pot fractional distillation methods with absolute olfactory modernism.
          </p>

          <p className="font-sans text-stone-700 text-sm leading-relaxed italic border-l-2 border-[#b8860b] pl-4">
            &ldquo;We wanted a scent that doesn't merely introduce you, but lingers as a permanent legend in the rooms you have exited.&rdquo; — Founder, Shah Habib
          </p>

          {/* Value Highlights */}
          <div className="space-y-6 pt-4">
            {values.map((v, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="w-10 h-10 shrink-0 bg-[#fcfaf7] border border-[#e8dfd3] rounded-full flex items-center justify-center transition-colors group-hover:bg-[#b8860b]/10">
                  {v.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-md font-semibold text-[#2d1e16]">
                    {v.title}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[#2d1e16]/80 leading-relaxed max-w-xl font-light">
                    {v.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
