"use client";

import React from "react";
import { clinicData } from "@/config/clinicData";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ArrowUp,
  Shield,
  Heart,
  FileText,
} from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#081B13] text-[#E6EDE8] border-t border-[#143A2C]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#143A2C] text-[#BD9865] flex items-center justify-center font-serif text-lg font-bold">
                AP
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-white leading-none">
                  {clinicData.name}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#CDAD7F] font-medium mt-1">
                  Dental Clinic & Aesthetics
                </span>
              </div>
            </div>

            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              {clinicData.tagline}. Dedicated to providing unhurried, gentle, and
              scientifically rigorous dental care in a tranquil setting.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-stone-300">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#BD9865]" />
                Autoclave Verified
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-[#BD9865]" />
                Anxiety-Free Care
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#BD9865]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-300">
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
                  About the Clinic
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("experience")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Patient Experience
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact & Hours
                </button>
              </li>
            </ul>
          </div>

          {/* Treatments List */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#BD9865]">
              Treatments
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-300">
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

          {/* Contact Summary */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#BD9865]">
              Get in Touch
            </h4>
            <div className="space-y-2.5 text-xs text-stone-300">
              <a
                href={`tel:${clinicData.contact.phoneRaw}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#BD9865] shrink-0" />
                <span>{clinicData.contact.phoneDisplay}</span>
              </a>

              <a
                href={`https://wa.me/${clinicData.contact.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{clinicData.contact.whatsappDisplay} (WhatsApp)</span>
              </a>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#BD9865] shrink-0 mt-0.5" />
                <span>
                  {clinicData.contact.addressLine1},{" "}
                  {clinicData.contact.cityStateZip}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#BD9865] shrink-0" />
                <span>Mon–Fri: 08:30 – 18:00 | Sat: 09:00 – 14:00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Disclaimer Box */}
        <div className="mt-12 p-4 rounded-2xl bg-[#0E291E] border border-[#1D4F3D] text-xs text-stone-300 flex items-start gap-3">
          <FileText className="w-4 h-4 text-[#BD9865] shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white block">
              Website Concept Demonstration Disclaimer:
            </span>
            <p className="text-[11px] text-stone-300 mt-0.5 leading-relaxed">
              This website demo is designed for AP Dental Care to showcase modern dental web architecture, patient experience presentation, and appointment workflows. It is not an officially approved or commissioned site. All contact numbers, physical addresses, clinician qualifications, and hours are editable placeholders ready to be customized with verified clinic details before launch.
            </p>
          </div>
        </div>

        {/* Copyright and back to top */}
        <div className="mt-8 pt-8 border-t border-[#143A2C] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            © 2026 {clinicData.name}. All rights reserved. Demonstration presentation.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#143A2C] text-stone-200 hover:text-white hover:bg-[#1D4F3D] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
