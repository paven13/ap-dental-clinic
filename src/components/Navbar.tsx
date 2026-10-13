"use client";

import React, { useState, useEffect } from "react";
import { clinicData } from "@/config/clinicData";
import {
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  Menu,
  X,
  ChevronRight,
  Shield,
} from "lucide-react";

interface NavbarProps {
  onBookClick?: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top utility bar */}
      <div className="bg-[#0E291E] text-[#E6EDE8] border-b border-[#143A2C] text-xs py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="flex items-center gap-1.5 text-stone-300">
              <Clock className="w-3.5 h-3.5 text-[#BD9865]" />
              <span className="hidden sm:inline">Mon–Fri:</span> 8:30 AM – 6:00 PM
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-stone-300">
              <Shield className="w-3.5 h-3.5 text-[#BD9865]" />
              Hospital-Grade Sterilization Protocols
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href={`tel:${clinicData.contact.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              title="Call clinic reception"
            >
              <Phone className="w-3.5 h-3.5 text-[#BD9865]" />
              <span>{clinicData.contact.phoneDisplay}</span>
            </a>
            <a
              href={`https://wa.me/${clinicData.contact.whatsappRaw}?text=${encodeURIComponent(
                "Hello AP Dental Care, I would like to enquire about an appointment."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 text-[#E6EDE8] hover:text-[#BD9865] transition-colors"
              title="Message clinic on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav
        className={`bg-[#FBF9F5]/95 backdrop-blur-md transition-all duration-300 border-b ${
          scrolled
            ? "border-[#E9E1D2] shadow-sm py-3.5"
            : "border-[#E9E1D2]/60 py-4 sm:py-5"
        }`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E291E] rounded-lg p-1"
          >
            {/* Elegant Monogram Emblem */}
            <div className="w-10 h-10 rounded-xl bg-[#0E291E] text-[#FBF9F5] flex items-center justify-center font-serif text-lg font-bold shadow-sm group-hover:bg-[#143A2C] transition-colors">
              <span className="tracking-tight text-[#BD9865]">AP</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#0E291E] leading-none">
                {clinicData.name}
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#627E6E] font-medium mt-0.5">
                Dental Clinic & Aesthetics
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#38433F]">
            <button
              onClick={() => scrollToSection("hero")}
              className="hover:text-[#0E291E] transition-colors cursor-pointer py-1"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("treatments")}
              className="hover:text-[#0E291E] transition-colors cursor-pointer py-1"
            >
              Treatments
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-[#0E291E] transition-colors cursor-pointer py-1"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className="hover:text-[#0E291E] transition-colors cursor-pointer py-1"
            >
              Patient Care
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="hover:text-[#0E291E] transition-colors cursor-pointer py-1"
            >
              Contact
            </button>
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${clinicData.contact.phoneRaw}`}
              className="px-4 py-2.5 rounded-full border border-[#CCD9CF] text-[#143A2C] text-sm font-semibold hover:bg-[#E6EDE8] transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#BD9865]" />
              <span>Call Us</span>
            </a>
            <button
              onClick={() => {
                if (onBookClick) onBookClick();
                else scrollToSection("appointment");
              }}
              className="px-5 py-2.5 rounded-full bg-[#0E291E] hover:bg-[#143A2C] text-[#FBF9F5] text-sm font-semibold transition-all shadow-sm hover:shadow flex items-center gap-2 group cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#BD9865]" />
              <span>Book Appointment</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => {
                if (onBookClick) onBookClick();
                else scrollToSection("appointment");
              }}
              className="px-3.5 py-2 rounded-full bg-[#0E291E] text-[#FBF9F5] text-xs font-semibold flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#BD9865]" />
              <span>Book</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#0E291E] hover:bg-[#E6EDE8] transition-colors focus-visible:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E9E1D2] bg-[#FBF9F5] px-4 pt-4 pb-6 mt-3 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-3 font-medium text-base text-[#1A221F]">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#E6EDE8] transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("treatments")}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#E6EDE8] transition-colors"
              >
                Treatments
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#E6EDE8] transition-colors"
              >
                About the Clinic
              </button>
              <button
                onClick={() => scrollToSection("experience")}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#E6EDE8] transition-colors"
              >
                Patient Care & Hygiene
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#E6EDE8] transition-colors"
              >
                Contact & Hours
              </button>
            </div>

            <div className="pt-3 border-t border-[#E9E1D2] space-y-2.5">
              <a
                href={`tel:${clinicData.contact.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-[#CCD9CF] text-[#0E291E] font-medium text-sm bg-white"
              >
                <Phone className="w-4 h-4 text-[#BD9865]" />
                <span>Call {clinicData.contact.phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${clinicData.contact.whatsappRaw}?text=${encodeURIComponent(
                  "Hello AP Dental Care, I would like to enquire about an appointment."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-700 text-white font-medium text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onBookClick) onBookClick();
                  else scrollToSection("appointment");
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#0E291E] text-white font-semibold text-sm shadow"
              >
                <Calendar className="w-4 h-4 text-[#BD9865]" />
                <span>Book an Appointment</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
