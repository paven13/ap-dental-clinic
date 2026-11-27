"use client";

import React, { useState, useEffect } from "react";
import { clinicData } from "@/config/clinicData";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

interface NavbarProps {
  onBookClick?: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { label: "Treatments", id: "treatments" },
    { label: "About", id: "about" },
    { label: "Patient Care", id: "experience" },
    { label: "Hours & Location", id: "contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#FAF8F4]/95 backdrop-blur-sm border-b transition-colors duration-200 ${
        scrolled ? "border-[#CCC5B8]" : "border-[#DDD8CE]"
      }`}
    >
      <nav
        className="max-w-6xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        {/* Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="flex items-baseline gap-2.5 group"
        >
          <span className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#16211D]">
            {clinicData.name}
          </span>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] text-[#4A5752]">
            Dental Clinic
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-[#4A5752]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="hover:text-[#16211D] transition-colors cursor-pointer py-1"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          {clinicData.contact.phoneRaw && (
            <a
              href={`tel:${clinicData.contact.phoneRaw}`}
              className="text-sm font-medium text-[#16211D] hover:text-[#183D2E] transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#9C7A4C]" />
              <span>{clinicData.contact.phoneDisplay}</span>
            </a>
          )}
          <button
            onClick={() => {
              if (onBookClick) onBookClick();
              else scrollToSection("appointment");
            }}
            className="px-5 py-2.5 bg-[#183D2E] hover:bg-[#112A20] text-[#FAF8F4] text-sm font-medium tracking-wide transition-colors cursor-pointer"
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => {
              if (onBookClick) onBookClick();
              else scrollToSection("appointment");
            }}
            className="px-3.5 py-2 bg-[#183D2E] text-[#FAF8F4] text-xs font-medium tracking-wide"
          >
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#16211D] hover:bg-[#F2EFE9] transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DDD8CE] bg-[#FAF8F4] px-5 py-5 space-y-4">
          <div className="flex flex-col divide-y divide-[#DDD8CE]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left py-3 text-sm font-medium text-[#16211D] hover:text-[#183D2E]"
              >
                {item.label}
              </button>
            ))}
          </div>

          {(clinicData.contact.phoneRaw || clinicData.contact.whatsappRaw) && (
            <div className="pt-2 flex flex-col gap-2.5">
              {clinicData.contact.phoneRaw && (
                <a
                  href={`tel:${clinicData.contact.phoneRaw}`}
                  className="w-full py-2.5 border border-[#DDD8CE] text-center text-sm font-medium text-[#16211D] flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#9C7A4C]" />
                  <span>Call {clinicData.contact.phoneDisplay}</span>
                </a>
              )}
              {clinicData.contact.whatsappRaw && (
                <a
                  href={`https://wa.me/${clinicData.contact.whatsappRaw}?text=${encodeURIComponent(
                    "Hello AP Dental Care, I would like to enquire about an appointment."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-[#183D2E] text-[#FAF8F4] text-center text-sm font-medium flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Reception</span>
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
