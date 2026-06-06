/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Heritage } from "./components/Heritage";
import { Collection } from "./components/Collection";
import { Testimonials } from "./components/Testimonials";
import { OrderForm } from "./components/OrderForm";
import { Footer } from "./components/Footer";
import { Sparkles, CheckCircle, Award, Compass, X, ClipboardCheck, ArrowRight } from "lucide-react";

interface ScentOrderReceipt {
  name: string;
  quantity: number;
  finalPrice: number;
}

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [selectedPerfumeId, setSelectedPerfumeId] = useState("oud-imperial");
  const [selectedSizeName, setSelectedSizeName] = useState("100 ml");
  
  // Custom dialog targets
  const [receipt, setReceipt] = useState<ScentOrderReceipt | null>(null);
  const [inscribedEmail, setInscribedEmail] = useState<string | null>(null);

  // Trigger scroll helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectPerfumeFromCollection = (perfumeId: string, sizeName: string) => {
    setSelectedPerfumeId(perfumeId);
    setSelectedSizeName(sizeName);
    scrollToSection("order");
  };

  const handleOrderSubmitted = (orderSum: ScentOrderReceipt) => {
    // Increase shopping bag indicator count
    setCartCount((c) => c + orderSum.quantity);
    // Render gorgeous reservation receipt certificate modal
    setReceipt(orderSum);
  };

  const handleNewsletterSubmitted = (email: string) => {
    // Render subscription verification modal
    setInscribedEmail(email);
  };

  return (
    <div className="min-h-screen bg-stone-950 font-sans text-stone-100 flex flex-col justify-between overflow-x-hidden">
      
      {/* Sticky Premium Header */}
      <Header
        cartCount={cartCount}
        onCartClick={() => scrollToSection("order")}
      />

      {/* Main Single Page Layout Sections */}
      <main className="flex-1">
        {/* 1. Hero Module */}
        <Hero
          onShopClick={() => scrollToSection("order")}
          onExploreNotesClick={() => scrollToSection("collection")}
        />

        {/* 2. Brand Story / Heritage Section */}
        <Heritage />

        {/* 3. Fragrance Notes & Collection Showcase */}
        <Collection
          onSelectPerfume={handleSelectPerfumeFromCollection}
        />

        {/* 4. Customer Testimonials */}
        <Testimonials />

        {/* 5. Booking Order Grid Card */}
        <OrderForm
          selectedPerfumeId={selectedPerfumeId}
          selectedSizeName={selectedSizeName}
          onOrderSuccess={handleOrderSubmitted}
        />
      </main>

      {/* Elegant Footer with VIP Newsletter Sub */}
      <Footer
        onNewsletterSuccess={handleNewsletterSubmitted}
      />

      {/* MODAL I: THE GOLD CERTIFICATE ORDER CONFIRMATION POPUP */}
      {receipt && (
        <div
          id="receipt-modal-backdrop"
          className="fixed inset-0 bg-stone-950/90 z-50 flex items-center justify-center p-4 [backdrop-filter:blur(8px)] transition-all animate-fade-in"
        >
          <div
            id="receipt-certification-card"
            className="w-full max-w-xl bg-gradient-to-br from-stone-900 to-stone-955 border-2 border-[#b8860b] p-8 md:p-12 rounded-sm text-center relative shadow-[0_0_50px_rgba(184,134,11,0.2)] overflow-hidden"
          >
            {/* Visual background accents */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#b8860b] via-[#dcd0c0] to-[#9a6e09]" />
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#b8860b]/5 rounded-full blur-3xl" />
            
            <button
              id="close-receipt-modal"
              onClick={() => setReceipt(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white hover:bg-stone-850 rounded-full transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Inner frame */}
            <div className="border border-[#b8860b]/20 p-6 md:p-8 space-y-6">
              
              <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-[#b8860b]/10 rounded-full border border-[#b8860b]/20 text-[#b8860b]">
                  <ClipboardCheck className="w-8 h-8" />
                </div>
                <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#b8860b] font-bold mt-2">
                  Acquirement Dispatch
                </span>
                <h3 className="font-serif text-3xl font-light text-stone-100 italic">
                  Reservation Certified
                </h3>
                <div className="h-[1px] w-12 bg-[#b8860b]/40 mt-1" />
              </div>

              <p className="font-sans text-xs text-stone-400 leading-relaxed font-light">
                An archival label has been printed for your flacon. Your sovereign purchase credentials are summarized securely below.
              </p>

              {/* Bill Details Box */}
              <div className="bg-stone-950/80 p-5 rounded border border-stone-850 text-left space-y-3.5">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-stone-500 border-b border-stone-900 pb-2">
                  <span>Vessel ID</span>
                  <span className="text-[#b8860b] font-semibold font-mono">
                    #SH-{(Math.floor(Math.random() * 89999) + 10000)}
                  </span>
                </div>
                
                <div className="space-y-2 font-sans text-xs text-stone-300">
                  <div className="flex justify-between">
                    <span className="text-stone-450">Fragrance Unit:</span>
                    <span className="font-semibold text-stone-100">{receipt.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-450">Quantity Selected:</span>
                    <span className="font-semibold text-stone-200">{receipt.quantity}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-450">Air Cargo Transit:</span>
                    <span className="font-semibold text-emerald-400 uppercase tracking-widest text-[9px]">Insured Priority Flights</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline border-t border-stone-900 pt-3">
                  <span className="font-serif text-xs uppercase tracking-widest text-stone-400">Total Charged</span>
                  <span className="font-serif text-xl font-bold text-[#b8860b]">${receipt.finalPrice}</span>
                </div>
              </div>

              {/* Decorative signature of distiller */}
              <div className="flex items-center justify-between pt-4 border-t border-stone-900/40 text-left">
                <div>
                  <p className="font-sans text-[8px] uppercase tracking-wider text-stone-500">Curation Vault Seal</p>
                  <p className="font-serif text-xs text-[#b8860b]/80 italic mt-0.5">Siddiq Al-Kamil</p>
                </div>
                <div className="text-right">
                  <p className="font-sans text-[8px] uppercase tracking-wider text-stone-500">Shipment Status</p>
                  <p className="font-sans text-[9px] uppercase tracking-wider text-emerald-400 font-bold mt-0.5">Awaiting Flight Cargo</p>
                </div>
              </div>

              <button
                id="receipt-return-btn"
                onClick={() => setReceipt(null)}
                className="w-full py-3.5 bg-[#b8860b] hover:bg-[#9a6e09] text-white font-sans text-xs tracking-widest uppercase font-bold rounded-sm mt-4 hover:shadow-lg transition-transform cursor-pointer"
              >
                Return to the Boutique
              </button>

            </div>
          </div>
        </div>
      )}

      {/* MODAL II: NEWSLETTER VIP INNER CIRCLE CONFIRMATION */}
      {inscribedEmail && (
        <div
          id="newsletter-modal-backdrop"
          className="fixed inset-0 bg-stone-950/80 z-50 flex items-center justify-center p-4 [backdrop-filter:blur(8px)] transition-all animate-fade-in"
        >
          <div
            id="newsletter-certified-card"
            className="w-full max-w-md bg-stone-900 border border-[#b8860b]/30 p-8 rounded-lg text-center shadow-2xl relative"
          >
            <button
              id="close-newsletter-modal"
              onClick={() => setInscribedEmail(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white hover:bg-stone-850 rounded-full transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="p-3 bg-[#b8860b]/10 rounded-full border border-[#b8860b]/25 text-[#b8860b] w-fit mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              
              <div className="space-y-2">
                <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#b8860b] font-bold block">Exclusive Inscription</span>
                <h3 className="font-serif text-2xl font-light text-stone-100">Welcome to the Inner Circle</h3>
                <p className="font-sans text-xs text-stone-400 leading-relaxed font-light max-w-sm mx-auto">
                  Your address <span className="text-stone-200 font-semibold">{inscribedEmail}</span> has been securely entered into the private register of Shah Habib.
                </p>
              </div>

              <div className="bg-stone-950 p-4 rounded border border-stone-850 text-xs text-stone-500 leading-normal italic">
                &ldquo;You will receive priority allocations of newly released ouds and private auctions at the start of each harvest.&rdquo;
              </div>

              <button
                id="newsletter-dismiss-btn"
                onClick={() => setInscribedEmail(null)}
                className="w-full py-3 bg-stone-800 hover:bg-stone-750 text-[#b8860b] border border-[#b8860b]/10 font-sans text-xs tracking-widest uppercase font-bold rounded-md transition-transform cursor-pointer"
              >
                Honored
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
