"use client";

import React from "react";
import Image from "next/image";
import { clinicData } from "@/config/clinicData";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onBookClick?: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  const scrollToTreatments = () => {
    const el = document.getElementById("treatments");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAppointment = () => {
    if (onBookClick) {
      onBookClick();
    } else {
      const el = document.getElementById("appointment");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 bg-[#FAF8F4] border-b border-[#DDD8CE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 space-y-8 pt-2">
            <div className="space-y-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7A4C] font-semibold">
                {clinicData.tagline}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] text-[#16211D] font-normal leading-[1.12] tracking-tight">
                Gentle, modern dental care crafted around{" "}
                <em className="italic text-[#183D2E]">your comfort.</em>
              </h1>

              <p className="text-base sm:text-lg text-[#4A5752] max-w-xl leading-relaxed">
                {clinicData.heroSubheadline}
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={scrollToAppointment}
                className="px-7 py-3.5 bg-[#183D2E] hover:bg-[#112A20] text-[#FAF8F4] text-sm font-medium tracking-wide transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={scrollToTreatments}
                className="px-7 py-3.5 border border-[#16211D]/25 hover:border-[#16211D] text-[#16211D] text-sm font-medium tracking-wide transition-colors cursor-pointer"
              >
                Explore Treatments
              </button>
            </div>

            {/* Quiet Architectural Spec Strip */}
            <div className="pt-8 border-t border-[#DDD8CE] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#16211D]">
                  Unhurried Visits
                </h2>
                <p className="text-xs text-[#4A5752] mt-1 leading-relaxed">
                  Dedicated appointment windows with time to listen and explain.
                </p>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#16211D]">
                  Clinical Hygiene
                </h2>
                <p className="text-xs text-[#4A5752] mt-1 leading-relaxed">
                  Autoclave-verified sterilization across every treatment suite.
                </p>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#16211D]">
                  Clear Estimates
                </h2>
                <p className="text-xs text-[#4A5752] mt-1 leading-relaxed">
                  Transparent treatment plans and fees discussed before care begins.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Framed Clinic Photography */}
          <div className="lg:col-span-5">
            <figure className="space-y-3">
              <div className="relative aspect-[4/5] w-full bg-[#EAE5DC] overflow-hidden border border-[#DDD8CE]">
                <Image
                  src="/images/clinic_hero.jpg"
                  alt="Modern, serene AP Dental Care treatment room with natural light and wood accents"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 480px"
                />
              </div>
              <figcaption className="flex items-center justify-between text-[11px] text-[#4A5752] border-b border-[#DDD8CE] pb-2">
                <span>Treatment Suite — {clinicData.name}</span>
                <span>Mon – Sat</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
