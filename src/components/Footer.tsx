"use client";

import React from "react";
import { clinicData } from "@/config/clinicData";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111C17] text-[#E6ECE8] border-t border-[#1D2E26]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-3">
            <span className="font-serif text-2xl text-white block">
              {clinicData.name}
            </span>
            <p className="text-xs text-[#B8C4BE] leading-relaxed max-w-xs">
              {clinicData.tagline}. Dedicated to unhurried, gentle, and
              evidence-based dental care.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D2B48C]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#B8C4BE]">
              <li>
                <button
                  onClick={() => scrollToSection("hero")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("treatments")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Treatments
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("experience")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Patient Care
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Hours & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D2B48C]">
              Treatments
            </h4>
            <ul className="space-y-2 text-xs text-[#B8C4BE]">
              {clinicData.treatments.map((t) => (
                <li key={t.id}>
                  <button
                    onClick={() => scrollToSection("treatments")}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {t.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D2B48C]">
              Clinic Hours
            </h4>
            <div className="space-y-2 text-xs text-[#B8C4BE]">
              <p>Mon – Thu: 08:30 AM – 06:00 PM</p>
              <p>Friday: 08:30 AM – 05:00 PM</p>
              <p>Saturday: 09:00 AM – 02:00 PM</p>
              {clinicData.contact.phoneRaw && (
                <p className="pt-1">
                  <a
                    href={`tel:${clinicData.contact.phoneRaw}`}
                    className="text-white hover:underline"
                  >
                    {clinicData.contact.phoneDisplay}
                  </a>
                </p>
              )}
              {clinicData.contact.email && (
                <p>
                  <a
                    href={`mailto:${clinicData.contact.email}`}
                    className="text-white hover:underline"
                  >
                    {clinicData.contact.email}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#98A69F]">
          <p>© 2026 {clinicData.name}. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#B8C4BE] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
