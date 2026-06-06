/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from "lucide-react";

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeReview = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-[#fcfaf7] border-t border-[#e8dfd3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#b8860b] font-semibold">
            Client Accolades
          </p>
          <h2 className="font-serif text-3xl md:text-5xl leading-tight font-light text-[#2d1e16]">
            Reviews from the <span className="italic font-normal text-[#b8860b]">Connoisseurs</span>
          </h2>
          <div className="w-16 h-[2.5px] bg-[#b8860b] mx-auto mt-4 rounded-sm" />
        </div>

        {/* Highlight Quote Layout */}
        <div className="max-w-4xl mx-auto bg-[#f2ece4] border border-[#e8dfd3] p-8 md:p-16 rounded-lg shadow-xl relative text-left">
          
          {/* Scent background watermarks */}
          <div className="absolute top-10 right-10 text-[#dcd0c0]/30 pointer-events-none z-0">
            <Quote className="w-24 h-24 stroke-[0.3]" />
          </div>

          <div className="relative z-10 space-y-6">
            
            {/* Stars and verified badge */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center text-[#b8860b]">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#b8860b] text-[#b8860b]" />
                ))}
                <span className="font-sans text-xs font-bold text-stone-600 ml-2">({activeReview.rating}.0 Rating)</span>
              </div>
              {activeReview.verified && (
                <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#fcfaf7] text-stone-600 font-sans text-[10px] uppercase tracking-widest font-bold border border-[#e8dfd3]">
                  <MessageSquare className="w-3 h-3 text-[#b8860b] mr-1.5" />
                  Verified Fragrance Collector
                </span>
              )}
            </div>

            {/* Testimonial Quote */}
            <p className="font-serif text-xl md:text-2xl lg:text-3xl font-light text-[#2d1e16] leading-relaxed italic">
              &ldquo;{activeReview.quote}&rdquo;
            </p>

            {/* Author details */}
            <div className="flex items-center gap-4 pt-6 border-t border-[#e8dfd3]">
              <div className="w-12 h-12 rounded-full bg-[#2d1e16] text-[#f2ece4] font-serif font-black text-lg flex items-center justify-center shadow-md border border-[#e8dfd3]/20">
                {activeReview.avatarLetter}
              </div>
              <div className="text-left">
                <p className="font-sans text-sm font-bold text-[#2d1e16]">{activeReview.name}</p>
                <p className="font-sans text-xs text-stone-500 tracking-wide mt-0.5">{activeReview.location}</p>
              </div>
            </div>

          </div>

          {/* Slider Controls */}
          <div className="absolute bottom-6 right-6 flex items-center space-x-3 z-20">
            <button
              id="prev-testimonial-btn"
              onClick={prevTestimonial}
              className="p-2.5 rounded-full border border-[#e8dfd3] hover:border-[#b8860b] hover:bg-stone-50 bg-[#fcfaf7] transition-colors cursor-pointer text-stone-700"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              id="next-testimonial-btn"
              onClick={nextTestimonial}
              className="p-2.5 rounded-full border border-[#e8dfd3] hover:border-[#b8860b] hover:bg-stone-50 bg-[#fcfaf7] transition-colors cursor-pointer text-stone-700"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel indicator dots */}
        <div className="flex justify-center space-x-2.5 mt-8 z-10 relative">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              id={`testimonial-dot-${idx}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                idx === activeIndex ? "w-8 bg-[#b8860b]" : "w-2 bg-stone-300 hover:bg-stone-400"
               }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
