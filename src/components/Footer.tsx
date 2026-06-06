/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, Mail, ArrowRight, Instagram, Facebook, Compass } from "lucide-react";

interface FooterProps {
  onNewsletterSuccess: (email: string) => void;
}

export function Footer({ onNewsletterSuccess }: FooterProps) {
  const [subEmail, setSubEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.trim()) {
      setError("Please input an email address first.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(subEmail)) {
      setError("Please input a valid email format.");
      return;
    }
    setError("");
    onNewsletterSuccess(subEmail);
    setSubEmail("");
  };

  return (
    <footer id="footer" className="brand-gradient-dark text-white pt-20 pb-10 relative overflow-hidden">
      
      {/* Decorative details */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#b8860b]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Upper footer grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-stone-850 text-left">
          
          {/* Main profile brief label */}
          <div className="md:col-span-4 space-y-4">
            <span className="font-serif text-2xl tracking-[0.25em] font-medium uppercase gold-gradient-text">
              SHAH HABIB
            </span>
            <p className="font-sans text-xs text-stone-450 leading-relaxed font-light mt-2 max-w-sm">
              We capture elegance in its purest, heavy-sillage state. Empowering discerning collectors worldwide with exceptional oil distillations.
            </p>
            
            {/* Social handles links */}
            <div className="flex items-center space-x-4 pt-2">
              <a href="#" className="p-2 bg-stone-900 hover:bg-[#b8860b]/15 border border-stone-850 hover:border-[#b8860b]/30 rounded-full transition-all duration-300 text-stone-400 hover:text-[#b8860b]">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-stone-900 hover:bg-[#b8860b]/15 border border-stone-850 hover:border-[#b8860b]/30 rounded-full transition-all duration-300 text-stone-400 hover:text-[#b8860b]">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-stone-900 hover:bg-[#b8860b]/15 border border-stone-850 hover:border-[#b8860b]/30 rounded-full transition-all duration-300 text-stone-400 hover:text-[#b8860b]">
                <Compass className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Scent directory links list (Collection, Story, Help guidelines) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-sans text-[10px] tracking-widest font-bold uppercase text-[#f2ece4]">Directory</h4>
              <ul className="space-y-2.5 font-sans text-xs text-stone-400">
                <li><a href="#collection" className="hover:text-[#b8860b] transition-colors">Our Collection</a></li>
                <li><a href="#heritage" className="hover:text-[#b8860b] transition-colors">The Heritage</a></li>
                <li><a href="#notes" className="hover:text-[#b8860b] transition-colors">Olfactory Symphony</a></li>
                <li><a href="#order" className="hover:text-[#b8860b] transition-colors">Reserve Bottle</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-sans text-[10px] tracking-widest font-bold uppercase text-[#f2ece4]">VIP Sillage</h4>
              <ul className="space-y-2.5 font-sans text-xs text-stone-400">
                <li><a href="#" className="hover:text-[#b8860b] transition-colors">Copper Alembics</a></li>
                <li><a href="#" className="hover:text-[#b8860b] transition-colors">Private Curation</a></li>
                <li><a href="#" className="hover:text-[#b8860b] transition-colors">Bespoke Flacons</a></li>
                <li><a href="#" className="hover:text-[#b8860b] transition-colors">Fragrance Concierge</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter subscription form */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans text-[10px] tracking-widest font-bold uppercase text-[#f2ece4]">Join the Inner Circle</h4>
            <p className="font-sans text-xs text-stone-450 leading-relaxed font-light">
              Subscribe to obtain priority alerts on limited mature distillations and seasonal Private Label releases.
            </p>
            
            <form onSubmit={handleSubSubmit} className="space-y-2 pt-1">
              <div className="flex border border-stone-850 rounded-md bg-stone-950 p-1 focus-within:border-[#b8860b]/60 transition-colors">
                <input
                  type="email"
                  placeholder="enter your email address..."
                  value={subEmail}
                  onChange={(e) => {
                    setSubEmail(e.target.value);
                    if (error) setError("");
                  }}
                  className="bg-transparent text-xs text-stone-200 placeholder-stone-705 px-3 py-2 focus:outline-none w-full font-sans tracking-wide"
                />
                <button
                  type="submit"
                  className="p-2 bg-[#b8860b] hover:bg-[#9a6e09] rounded text-white font-bold transition-all flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Subscribe Newsletter"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {error && (
                <p className="font-sans text-[10px] text-red-450">{error}</p>
              )}
            </form>
          </div>

        </div>

        {/* Lower copyright and policy notes */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-sans text-[11px] text-stone-500 font-light">
            &copy; {new Date().getFullYear()} Shah Habib Parfums. All Rights Reserved. Crafted for Haute Parfumerie collectors.
          </p>
          <div className="flex items-center space-x-6 text-[11px] text-stone-550 font-sans uppercase tracking-widest">
            <a href="#" className="hover:text-stone-400 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-stone-400 transition-colors">Terms of Acquirement</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
