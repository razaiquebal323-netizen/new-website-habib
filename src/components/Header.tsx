/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, Star } from "lucide-react";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export function Header({ cartCount, onCartClick }: HeaderProps) {
  const [scrollY, setScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      setIsMobileMenuOpen(false);
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isScrolled = scrollY > 20;

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#fcfaf7]/95 [backdrop-filter:blur(12px)] border-b border-[#e8dfd3] py-4 shadow-xl"
          : "bg-gradient-to-b from-[#2d1e16]/80 to-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Mobile Toggle Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden flex items-center justify-center p-2 rounded-full transition-colors ${
            isScrolled ? "text-[#2d1e16] hover:bg-stone-200" : "text-stone-100 hover:bg-white/10"
          }`}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Identity */}
        <a
          id="brand-logo"
          href="#"
          onClick={(e) => handleLinkClick(e, "hero")}
          className="flex flex-col items-center group"
        >
          <span className={`font-serif text-2xl md:text-3xl tracking-[0.25em] font-medium uppercase transition-colors duration-300 ${
            isScrolled ? "text-[#2d1e16] group-hover:text-[#b8860b]" : "text-white group-hover:text-amber-350"
          }`}>
            SHAH HABIB
          </span>
          <span className={`font-sans text-[7px] md:text-[9px] tracking-[0.4em] uppercase font-semibold mt-1 ${
            isScrolled ? "text-[#b8860b]" : "text-amber-400"
          }`}>
            HAUTE PARFUMERIE
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-10">
          <a
            id="nav-link-collection"
            href="#collection"
            onClick={(e) => handleLinkClick(e, "collection")}
            className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-300 relative py-1 group ${
              isScrolled ? "text-[#2d1e16]/80 hover:text-[#b8860b]" : "text-stone-200 hover:text-amber-300"
            }`}
          >
            Collection
            <span className={`absolute bottom-0 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${
              isScrolled ? "bg-[#b8860b]" : "bg-amber-400"
            }`}></span>
          </a>
          <a
            id="nav-link-heritage"
            href="#hero"
            onClick={(e) => handleLinkClick(e, "hero")}
            className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-300 relative py-1 group ${
              isScrolled ? "text-[#2d1e16]/80 hover:text-[#b8860b]" : "text-stone-200 hover:text-amber-300"
            }`}
          >
            Home
            <span className={`absolute bottom-0 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${
              isScrolled ? "bg-[#b8860b]" : "bg-amber-400"
            }`}></span>
          </a>
          <a
            id="nav-link-notes"
            href="#notes"
            onClick={(e) => handleLinkClick(e, "notes")}
            className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-300 relative py-1 group ${
              isScrolled ? "text-[#2d1e16]/80 hover:text-[#b8860b]" : "text-stone-200 hover:text-amber-300"
            }`}
          >
            Scent Symphony
            <span className={`absolute bottom-0 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${
              isScrolled ? "bg-[#b8860b]" : "bg-amber-400"
            }`}></span>
          </a>
          <a
            id="nav-link-order"
            href="#order"
            onClick={(e) => handleLinkClick(e, "order")}
            className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-300 relative py-1 group ${
              isScrolled ? "text-[#b8860b] hover:text-[#9a6e09]" : "text-amber-200 hover:text-amber-300"
            }`}
          >
            Order Scent
            <span className={`absolute bottom-0 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${
              isScrolled ? "bg-[#b8860b]" : "bg-amber-400"
            }`}></span>
          </a>
          <a
            id="nav-link-about"
            href="#heritage"
            onClick={(e) => handleLinkClick(e, "heritage")}
            className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-300 relative py-1 group ${
              isScrolled ? "text-[#2d1e16]/80 hover:text-[#b8860b]" : "text-stone-200 hover:text-amber-300"
            }`}
          >
            About Us
            <span className={`absolute bottom-0 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${
              isScrolled ? "bg-[#b8860b]" : "bg-amber-400"
            }`}></span>
          </a>
          <a
            id="nav-link-contact"
            href="#footer"
            onClick={(e) => handleLinkClick(e, "footer")}
            className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-300 py-1.5 px-4 border rounded-sm ${
              isScrolled
                ? "border-[#2d1e16]/30 hover:border-[#2d1e16]/80 text-[#2d1e16]/80 hover:text-[#b8860b] hover:bg-[#2d1e16]/5"
                : "border-stone-200/30 hover:border-stone-100 text-stone-200 hover:text-amber-300 hover:bg-white/5"
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Action Button & Shopping Cart */}
        <div className="flex items-center space-x-4">
          <button
            id="cart-button"
            onClick={onCartClick}
            className={`relative p-2.5 rounded-full transition-all duration-300 flex items-center justify-center ${
              isScrolled
                ? "bg-[#f2ece4] text-[#2d1e16] hover:bg-[#e8dfd3]"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span
                id="cart-badge"
                className="absolute -top-1.5 -right-1.5 w-5 h-5 flex items-center justify-center bg-[#b8860b] text-white font-sans text-[10px] font-bold rounded-full animate-bounce"
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Luxury CTA */}
          <a
            id="header-cta"
            href="#order"
            onClick={(e) => handleLinkClick(e, "order")}
            className={`hidden lg:inline-flex px-5 py-2 rounded-sm font-sans text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-300 ${
              isScrolled
                ? "border border-[#2d1e16] text-[#2d1e16] hover:bg-[#2d1e16] hover:text-white"
                : "border border-amber-400/40 hover:border-amber-400 text-amber-300 hover:text-amber-200 bg-amber-950/20 hover:bg-amber-950/40"
            }`}
          >
            Reserve
          </a>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-drawer-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/65 z-40 transition-opacity duration-300 md:hidden"
        />
      )}

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-drawer"
        className={`fixed top-0 left-0 w-72 h-full bg-stone-950 z-50 border-r border-amber-950/20 transition-transform duration-500 ease-out md:hidden flex flex-col p-8 justify-between ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex justify-end mb-8">
            <button
              id="mobile-drawer-close"
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 -mr-2 text-stone-300 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center mb-8">
            <span className="font-serif text-lg tracking-widest uppercase text-amber-200">
              SHAH HABIB
            </span>
            <div className="h-[1px] w-12 bg-amber-400/30 mx-auto mt-2"></div>
          </div>

          <nav id="mobile-nav" className="flex flex-col space-y-6">
            <a
              id="mobile-link-collection"
              href="#collection"
              onClick={(e) => handleLinkClick(e, "collection")}
              className="font-sans text-sm tracking-widest uppercase font-medium text-stone-200 hover:text-amber-300 transition-colors py-1"
            >
              Collection
            </a>
            <a
              id="mobile-link-heritage"
              href="#hero"
              onClick={(e) => handleLinkClick(e, "hero")}
              className="font-sans text-sm tracking-widest uppercase font-medium text-stone-200 hover:text-amber-300 transition-colors py-1"
            >
              Home
            </a>
            <a
              id="mobile-link-notes"
              href="#notes"
              onClick={(e) => handleLinkClick(e, "notes")}
              className="font-sans text-sm tracking-widest uppercase font-medium text-stone-200 hover:text-amber-300 transition-colors py-1"
            >
              Scent Symphony
            </a>
            <a
              id="mobile-link-order"
              href="#order"
              onClick={(e) => handleLinkClick(e, "order")}
              className="font-sans text-sm tracking-widest uppercase font-medium text-amber-300 hover:text-amber-400 transition-colors py-1"
            >
              Order Scent
            </a>
            <a
              id="mobile-link-about"
              href="#heritage"
              onClick={(e) => handleLinkClick(e, "heritage")}
              className="font-sans text-sm tracking-widest uppercase font-medium text-stone-200 hover:text-amber-300 transition-colors py-1"
            >
              About Us
            </a>
            <a
              id="mobile-link-contact"
              href="#footer"
              onClick={(e) => handleLinkClick(e, "footer")}
              className="font-sans text-sm tracking-widest uppercase font-medium text-amber-300 hover:text-amber-400 transition-colors py-1"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="border-t border-stone-800/60 pt-6">
          <p className="font-sans text-[10px] tracking-wider text-stone-400 text-center uppercase">
            Exclusive Oud & Ambers
          </p>
          <div className="flex justify-center items-center mt-3 text-amber-400">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <Star className="w-3.5 h-3.5 fill-amber-400 ml-1" />
            <Star className="w-3.5 h-3.5 fill-amber-400 ml-1" />
            <Star className="w-3.5 h-3.5 fill-amber-400 ml-1" />
            <Star className="w-3.5 h-3.5 fill-amber-400 ml-1" />
          </div>
        </div>
      </div>
    </header>
  );
}
