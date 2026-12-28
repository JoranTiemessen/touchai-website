"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function NavbarDemo() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const vorige = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // breed scherm (bv. telefoon naar liggend): menu en knop verdwijnen, dus menu dicht en slot eraf
    const breed = window.matchMedia("(min-width: 768px)");
    const sluit = () => { if (breed.matches) setMenuOpen(false); };
    sluit();
    breed.addEventListener("change", sluit);
    return () => { document.body.style.overflow = vorige; breed.removeEventListener("change", sluit); };
  }, [menuOpen]);

  const navLinks = [
    { label: "Waar zit het werk", href: "/#ai-team" },
    { label: "Aanpak", href: "/#aanpak" },
    { label: "Diensten", href: "/diensten" },
    { label: "Wat het kost", href: "/#prijs" },
    { label: "Over ons", href: "/about" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 pt-4 md:pt-5">
      <nav className={`max-w-6xl mx-auto px-4 sm:px-6 transition-all duration-300 ${scrolled || menuOpen ? "navpill" : ""} ${menuOpen ? "navpill-open" : ""}`}>
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16 md:h-[68px]" : "h-20 md:h-24"}`}>
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className={`relative flex-shrink-0 transition-[width,height] duration-300 ${scrolled ? "w-9 h-9 md:w-10 md:h-10" : "w-14 h-14 md:w-16 md:h-16"}`}>
              <Image
                src="/logo.png"
                alt="Touch AI Agency"
                fill
                sizes="64px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className={`logo-word font-bold text-gray-900 tracking-[-0.02em] transition-[font-size] duration-300 ${scrolled ? "text-lg" : "text-xl md:text-2xl"}`}
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                TOUCH AI
              </span>
              <span
                className={`font-semibold text-brand-400 tracking-[0.18em] uppercase transition-[font-size] duration-300 ${scrolled ? "text-[10px]" : "text-xs md:text-sm"}`}
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                Agency
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="link-underline text-sm font-medium text-gray-600 hover:text-brand-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="https://calendly.com/joran-touchaiagency/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-400 text-white text-sm font-semibold hover:bg-brand-500 active:bg-brand-600 transition-colors duration-200"
              style={{ boxShadow: "0 4px 14px rgba(110,173,212,0.4)" }}
            >
              Plan het gesprek
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-brand-400 hover:bg-brand-50 transition-colors duration-200 focus-visible:outline-brand-400 focus-visible:outline-2"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-0.5 bg-current transition-transform duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-[7.5px]" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-opacity duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-transform duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-[7.5px]" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-y-auto overscroll-contain transition-[max-height] duration-300 ${
            menuOpen ? "max-h-[calc(100dvh-7rem)] pb-4" : "max-h-0 overflow-hidden"
          }`}
        >
          <div className="flex flex-col gap-1 pt-2 border-t border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-gray-600 hover:text-brand-400 hover:bg-brand-50 rounded-lg transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://calendly.com/joran-touchaiagency/30min"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 btn-primary text-center px-5 py-2.5 rounded-full bg-brand-400 text-white text-sm font-semibold hover:bg-brand-500 transition-colors duration-200"
            >
              Plan het gesprek
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
