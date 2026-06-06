/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { LUXURY_COLLECTION } from "../data";
import { OrderInput } from "../types";
import { ShieldAlert, CheckCircle, Truck, Gift, ClipboardCheck, Sparkles, Star } from "lucide-react";

interface OrderFormProps {
  selectedPerfumeId: string;
  selectedSizeName: string;
  onOrderSuccess: (orderSum: { name: string; quantity: number; finalPrice: number }) => void;
}

export function OrderForm({ selectedPerfumeId, selectedSizeName, onOrderSuccess }: OrderFormProps) {
  // Main local inputs
  const [perfumeId, setPerfumeId] = useState(selectedPerfumeId);
  const [sizeName, setSizeName] = useState(selectedSizeName);
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [giftWrapping, setGiftWrapping] = useState(false);
  const [notes, setNotes] = useState("");

  // Error feedback states
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Sync state if selections change from external clicks (collection showcases)
  useEffect(() => {
    if (selectedPerfumeId) {
      setPerfumeId(selectedPerfumeId);
    }
  }, [selectedPerfumeId]);

  useEffect(() => {
    if (selectedSizeName) {
      setSizeName(selectedSizeName);
    }
  }, [selectedSizeName]);

  const activePerfume = LUXURY_COLLECTION.find((p) => p.id === perfumeId) || LUXURY_COLLECTION[0];

  // Auto-resolve valid size if current selected size name doesn't exist for the switched perfume
  const sizeOptions = activePerfume.sizes;
  const activeSize = sizeOptions.find((s) => s.size === sizeName) || sizeOptions[0];

  useEffect(() => {
    if (!sizeOptions.find((s) => s.size === sizeName)) {
      setSizeName(sizeOptions[0].size);
    }
  }, [perfumeId, sizeOptions, sizeName]);

  // Compute pricing
  const unitPrice = activeSize.price;
  const wrappingFee = giftWrapping ? 10 : 0;
  const totalPrice = unitPrice * quantity + wrappingFee;

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!fullName.trim()) tempErrors.fullName = "Recipient name is required";
    if (!email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!address.trim()) tempErrors.address = "Delivery address is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Trigger completion details
    onOrderSuccess({
      name: `${activePerfume.name} (${activeSize.size})`,
      quantity: quantity,
      finalPrice: totalPrice
    });

    // Reset inputs gracefully
    setFullName("");
    setEmail("");
    setAddress("");
    setNotes("");
    setGiftWrapping(false);
    setQuantity(1);
  };

  return (
    <section id="order" className="py-24 brand-gradient-dark text-white relative">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#b8860b]/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#b8860b] font-semibold">
            Bespoke Reservation
          </p>
          <h2 className="font-serif text-3xl md:text-5xl leading-tight font-light">
            Acquire Your <span className="italic font-normal gold-gradient-text">Signature Bottle</span>
          </h2>
          <div className="w-16 h-[1.5px] bg-[#b8860b] mx-auto mt-4" />
          <p className="font-sans text-xs md:text-sm text-stone-350 leading-relaxed max-w-xl mx-auto">
            Reserve an authentic hand-numbered flacon from our copper distillation house. Secured checkout with tracked express courier air shipment.
          </p>
        </div>

        {/* Form Container Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Scent selector card columns (Left column) */}
          <div className="lg:col-span-5 bg-stone-900 border border-stone-800 rounded-xl p-8 space-y-6 text-left">
            <div>
              <h3 className="font-serif text-2xl font-light text-stone-100 mb-1">Olfactory Profile</h3>
              <p className="font-sans text-xs text-stone-400">Configure your signature bottle size and sillage options.</p>
              <div className="h-[1px] bg-stone-800 w-full my-4" />
            </div>

            {/* Perfume pick */}
            <div className="space-y-2">
              <label htmlFor="perfume-select" className="font-sans text-[10px] uppercase tracking-widest text-stone-400 font-bold">1. Select Scent creation</label>
              <select
                id="perfume-select"
                value={perfumeId}
                onChange={(e) => setPerfumeId(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-md px-4 py-3 font-sans text-sm tracking-wide text-amber-100 focus:outline-none focus:border-[#b8860b] cursor-pointer"
              >
                {LUXURY_COLLECTION.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sizes & Availability block pick */}
            <div className="space-y-3">
              <span className="font-sans text-[10px] uppercase tracking-widest text-stone-400 font-bold block">2. Flacon Volume Size</span>
              <div className="grid grid-cols-2 gap-3">
                {sizeOptions.map((sz, idx) => {
                  const isSelected = sz.size === sizeName;
                  return (
                    <button
                      key={idx}
                      id={`volume-select-${sz.size.replace(" ", "")}`}
                      type="button"
                      onClick={() => setSizeName(sz.size)}
                      className={`p-3.5 rounded-lg border-2 text-left flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? "border-[#b8860b] bg-[#b8860b]/15 shadow-[0_0_12px_rgba(184,134,11,0.2)]"
                          : "border-stone-850 bg-stone-950 hover:border-stone-700"
                      }`}
                    >
                      <span className={`font-sans text-xs font-semibold ${isSelected ? "text-[#b8860b]" : "text-stone-300"}`}>
                        {sz.size}
                      </span>
                      <div className="flex items-baseline justify-between mt-4 w-full">
                        <span className="font-serif text-sm font-bold text-white">${sz.price}</span>
                        <span className={`text-[8px] tracking-widest uppercase font-bold ${
                          sz.availability === "In Stock" ? "text-emerald-400" : "text-[#b8860b]"
                        }`}>
                          {sz.availability === "In Stock" ? "Ready" : "Low"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-2">
              <span className="font-sans text-[10px] uppercase tracking-widest text-stone-400 font-bold block">3. Quantity</span>
              <div className="flex items-center space-x-3 w-32 border border-stone-850 rounded-md bg-stone-950 overflow-hidden p-1">
                <button
                  id="qty-decrement"
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded hover:bg-stone-800 flex items-center justify-center font-bold text-stone-400 hover:text-white cursor-pointer"
                >
                  -
                </button>
                <span className="flex-1 font-sans text-xs font-bold text-center text-white">{quantity}</span>
                <button
                  id="qty-increment"
                  type="button"
                  onClick={() => setQuantity(q => Math.min(10, q + 1))}
                  className="w-8 h-8 rounded hover:bg-stone-800 flex items-center justify-center font-bold text-stone-400 hover:text-white cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Gifting options checkbox */}
            <div className="pt-2">
              <button
                id="gift-wrapping-toggle"
                type="button"
                onClick={() => setGiftWrapping(!giftWrapping)}
                className={`w-full p-4 border rounded-lg text-left flex items-start gap-3.5 transition-all cursor-pointer ${
                  giftWrapping
                    ? "border-[#b8860b]/40 bg-[#b8860b]/12 text-white"
                    : "border-stone-850 bg-stone-950/40 text-stone-400 hover:border-stone-800"
                }`}
              >
                <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                  giftWrapping ? "bg-[#b8860b] border-[#b8860b] text-white" : "border-stone-700 bg-stone-900"
                }`}>
                  {giftWrapping && <span className="font-bold text-[10px]">✓</span>}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                     <Gift className={`w-4 h-4 ${giftWrapping ? "text-[#b8860b]" : "text-stone-500"}`} />
                    <span className="font-sans text-xs font-semibold text-stone-250">Luxurious Wood-Box Gift Wrapping</span>
                  </div>
                  <p className="font-sans text-[10px] text-stone-500 font-light">
                    Housed in a luxury hand-waxed dark walnut cedar-chest with a customized gold-wax sealed greeting scroll (+ $10).
                  </p>
                </div>
              </button>
            </div>

            {/* Summary details */}
            <div className="bg-stone-950 p-4 rounded-lg border border-stone-850 space-y-2.5">
              <div className="flex justify-between font-sans text-xs text-stone-400">
                <span>Subtotal ({quantity}x {activeSize.size})</span>
                <span>${unitPrice * quantity}</span>
              </div>
              {giftWrapping && (
                <div className="flex justify-between font-sans text-xs text-stone-400">
                  <span>Custom Walnut Box</span>
                  <span>+$10</span>
                </div>
              )}
              <div className="flex justify-between font-sans text-xs text-stone-500 border-t border-stone-900 pt-2.5">
                <span>Insured Global Courier</span>
                <span className="text-emerald-400 font-semibold uppercase tracking-widest text-[9px]">Complimentary</span>
              </div>
              <div className="flex justify-between items-baseline pt-2">
                <span className="font-serif text-xs uppercase tracking-widest text-stone-300">Total Price</span>
                <span className="font-serif text-2xl font-bold text-[#b8860b] animate-pulse">${totalPrice}</span>
              </div>
            </div>
          </div>

          {/* Checkout Info fields (Right form column) */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-stone-900 border border-stone-800 rounded-xl p-8 text-left space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-light text-stone-100 mb-1">Recipient Dossier</h3>
              <p className="font-sans text-xs text-stone-400">Dossier required for signature hand-numbered flight logs.</p>
              <div className="h-[1px] bg-stone-800 w-full my-4" />
            </div>

            {/* Recipient Full name */}
            <div className="space-y-1.5">
              <label htmlFor="full-name-input" className="font-sans text-[10px] uppercase tracking-widest text-stone-400 font-bold block">
                Full Name <span className="text-[#b8860b]">*</span>
              </label>
              <input
                id="full-name-input"
                type="text"
                placeholder="Lord / Lady Charles Dupont"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={`w-full bg-stone-950 border rounded-md px-4 py-3 font-sans text-sm text-stone-200 placeholder-stone-705 focus:outline-none ${
                  errors.fullName ? "border-red-500 focus:border-red-500" : "border-stone-850 focus:border-[#b8860b]"
                }`}
              />
              {errors.fullName && (
                <p className="text-[10px] text-red-400 font-medium font-sans flex items-center gap-1">
                  <ShieldAlert className="w-3 h-3 text-red-400" /> {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email-input" className="font-sans text-[10px] uppercase tracking-widest text-stone-400 font-bold block">
                Email Address <span className="text-[#b8860b]">*</span>
              </label>
              <input
                id="email-input"
                type="email"
                placeholder="connoisseur@shahhabib.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-stone-950 border rounded-md px-4 py-3 font-sans text-sm text-stone-200 placeholder-stone-705 focus:outline-none ${
                  errors.email ? "border-red-500 focus:border-red-500" : "border-stone-850 focus:border-[#b8860b]"
                }`}
              />
              {errors.email && (
                <p className="text-[10px] text-red-400 font-medium font-sans flex items-center gap-1">
                  <ShieldAlert className="w-3 h-3 text-red-400" /> {errors.email}
                </p>
              )}
            </div>

            {/* Delivery address */}
            <div className="space-y-1.5">
              <label htmlFor="address-input" className="font-sans text-[10px] uppercase tracking-widest text-stone-400 font-bold block">
                Delivery Air-Address <span className="text-[#b8860b]">*</span>
              </label>
              <textarea
                id="address-input"
                rows={3}
                placeholder="100 Rue du Faubourg Saint-Honoré, Esc. B, Paris 75008, France"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={`w-full bg-stone-950 border rounded-md px-4 py-3 font-sans text-sm text-stone-200 placeholder-stone-705 focus:outline-none resize-none ${
                  errors.address ? "border-red-500 focus:border-red-500" : "border-stone-850 focus:border-[#b8860b]"
                }`}
              />
              {errors.address && (
                <p className="text-[10px] text-red-400 font-medium font-sans flex items-center gap-1">
                  <ShieldAlert className="w-3 h-3 text-red-400" /> {errors.address}
                </p>
              )}
            </div>

            {/* Custom note instructions */}
            <div className="space-y-1.5">
              <label htmlFor="notes-input" className="font-sans text-[10px] uppercase tracking-widest text-stone-400 font-bold block">
                Calligrapher Message or delivery requests <span className="text-stone-600 font-normal">(Optional)</span>
              </label>
              <textarea
                id="notes-input"
                rows={2}
                placeholder="Please state: 'For my beloved Victoria, on our golden jubilee.' Write in imperial gold script..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-stone-950 border border-stone-850 rounded-md px-4 py-3 font-sans text-sm text-stone-200 placeholder-stone-705 focus:outline-none resize-none focus:border-[#b8860b]"
              />
            </div>

            {/* Trust and flight assurance notices */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-stone-950 p-4 rounded-lg border border-stone-850">
              <div className="flex gap-2.5">
                <Truck className="w-5 h-5 text-[#b8860b] shrink-0" />
                <div className="space-y-0.5">
                  <p className="font-sans text-[11px] font-bold text-stone-200 uppercase tracking-wider">Fast tracked cargo</p>
                  <p className="font-sans text-[10px] text-stone-500 leading-normal">Full status tracking with high-value courier flight guard.</p>
                </div>
              </div>
              <div className="flex gap-2.5">
                <ClipboardCheck className="w-5 h-5 text-[#b8860b] shrink-0" />
                <div className="space-y-0.5">
                  <p className="font-sans text-[11px] font-bold text-stone-200 uppercase tracking-wider">Safe Scent Maturation</p>
                  <p className="font-sans text-[10px] text-stone-500 leading-normal">Sealed hermetically under direct UV shielding structures.</p>
                </div>
              </div>
            </div>

            {/* Submit Reservation button */}
            <button
              id="reserve-submit-btn"
              type="submit"
              className="w-full py-4.5 bg-[#b8860b] hover:bg-[#9a6e09] text-white font-sans text-xs tracking-[0.3em] uppercase font-extrabold rounded-sm focus:outline-none transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Order & Reserve {activePerfume.name} Flacon
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}
