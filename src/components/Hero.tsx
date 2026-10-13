"use client";

import React from "react";
import Image from "next/image";
import { clinicData } from "@/config/clinicData";
import {
  Calendar,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  PhoneCall,
  Clock,
  CheckCircle2,
} from "lucide-react";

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
      className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24 bg-[#FBF9F5]"
    >
      {/* Subtle organic decorative background gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#E6EDE8]/60 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#F3EEE4]/80 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline & Value Propositions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Editorial Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6EDE8] border border-[#CCD9CF] text-[#143A2C] text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4 text-[#BD9865]" />
              <span>Modern, Anxiety-Free Dental Care</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0E291E] font-medium leading-[1.15] tracking-tight">
                Gentle, modern dental care crafted around{" "}
                <span className="italic font-serif font-normal text-[#1D4F3D] underline decoration-[#BD9865]/40 underline-offset-8">
                  your comfort.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#38433F] max-w-2xl leading-relaxed font-normal">
                {clinicData.heroSubheadline} We take the rush out of dentistry,
                combining state-of-the-art diagnostics with genuine human warmth.
              </p>
            </div>

            {/* Trust Highlights Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/70 border border-[#E9E1D2]">
                <ShieldCheck className="w-5 h-5 text-[#143A2C] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-[#0E291E]">
                    Hospital-Grade Hygiene
                  </h4>
                  <p className="text-[11px] text-[#5F6C67] mt-0.5">
                    Strict sterilization in all suites
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/70 border border-[#E9E1D2]">
                <HeartHandshake className="w-5 h-5 text-[#143A2C] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-[#0E291E]">
                    Unhurried Care
                  </h4>
                  <p className="text-[11px] text-[#5F6C67] mt-0.5">
                    Time to listen & explain options
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/70 border border-[#E9E1D2]">
                <Sparkles className="w-5 h-5 text-[#BD9865] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-[#0E291E]">
                    Digital Precision
                  </h4>
                  <p className="text-[11px] text-[#5F6C67] mt-0.5">
                    Low-dose 3D diagnostics
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={scrollToAppointment}
                className="px-7 py-3.5 rounded-full bg-[#0E291E] hover:bg-[#143A2C] text-[#FBF9F5] font-semibold text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Calendar className="w-5 h-5 text-[#BD9865]" />
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToTreatments}
                className="px-6 py-3.5 rounded-full bg-white hover:bg-[#F3EEE4] text-[#143A2C] border border-[#CCD9CF] font-medium text-base transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Treatments</span>
              </button>

              <a
                href={`tel:${clinicData.contact.phoneRaw}`}
                className="inline-flex sm:hidden items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E6EDE8] text-[#0E291E] font-medium text-sm"
              >
                <PhoneCall className="w-4 h-4 text-[#BD9865]" />
                <span>Call {clinicData.contact.phoneDisplay}</span>
              </a>
            </div>

            {/* Patient reassurance banner */}
            <div className="flex items-center gap-4 pt-2 text-xs text-[#5F6C67]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Same-day dental triage available</span>
              </div>
              <span className="text-stone-300">•</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Transparent fee estimates</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Art-Directed Photography & Floating Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] lg:aspect-[5/4] bg-stone-200">
                <Image
                  src="/images/clinic_hero.jpg"
                  alt="Modern, serene AP Dental Care treatment room with natural light and wood accents"
                  fill
                  priority
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/40 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#0E291E]">
                      Tranquil Clinic Environment
                    </p>
                    <p className="text-[10px] text-[#5F6C67]">
                      Designed to reduce dental anxiety
                    </p>
                  </div>
                  <span className="text-[10px] font-medium px-2 py-1 rounded bg-[#E6EDE8] text-[#143A2C]">
                    AP Dental Care
                  </span>
                </div>
              </div>

              {/* Top-Right Floating Pill Badge */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-white shadow-xl border border-[#CCD9CF]/60 rounded-2xl p-3 flex items-center gap-3 backdrop-blur-md">
                <div className="w-9 h-9 rounded-xl bg-[#E6EDE8] text-[#143A2C] flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5 text-[#BD9865]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0E291E]">
                    Punctual Scheduling
                  </div>
                  <div className="text-[10px] text-[#5F6C67]">
                    Zero rushed overlap
                  </div>
                </div>
              </div>

              {/* Bottom-Left Floating Pill Badge */}
              <div className="absolute -bottom-6 -left-2 sm:-left-6 bg-[#0E291E] text-white shadow-2xl border border-[#1D4F3D] rounded-2xl p-3.5 hidden sm:flex items-center gap-3 max-w-[240px]">
                <div className="w-9 h-9 rounded-xl bg-[#143A2C] text-[#BD9865] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-stone-100">
                    Gentle Care First
                  </div>
                  <div className="text-[10px] text-stone-300">
                    Comfort-focused numbing & care
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
