"use client";

import React from "react";
import { clinicData } from "@/config/clinicData";
import {
  Heart,
  MessageSquareCheck,
  ShieldCheck,
  Sparkles,
  CheckCircle,
  Check,
} from "lucide-react";

export function PatientExperience() {
  const journeySteps = [
    {
      step: "01",
      title: "Warm Welcome & Intake",
      desc: "We listen to your current concerns, past dental experiences, and comfort preferences before beginning.",
    },
    {
      step: "02",
      title: "Digital Low-Dose Imaging",
      desc: "High-definition intraoral views allow you to see your teeth clearly on screen alongside your clinician.",
    },
    {
      step: "03",
      title: "Open Treatment Discussion",
      desc: "We review clinical options together, detailing procedures, preventive tips, and clear cost estimates.",
    },
    {
      step: "04",
      title: "Gentle Care at Your Pace",
      desc: "You remain in control throughout. If you need a pause or break, simply raise your hand at any moment.",
    },
  ];

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case "heart":
        return <Heart className="w-6 h-6 text-[#BD9865]" />;
      case "message-circle":
        return <MessageSquareCheck className="w-6 h-6 text-[#BD9865]" />;
      case "shield-check":
        return <ShieldCheck className="w-6 h-6 text-[#BD9865]" />;
      case "sparkles":
        return <Sparkles className="w-6 h-6 text-[#BD9865]" />;
      default:
        return <CheckCircle className="w-6 h-6 text-[#BD9865]" />;
    }
  };

  return (
    <section
      id="experience"
      className="py-20 lg:py-28 bg-[#0E291E] text-[#FBF9F5] relative overflow-hidden"
    >
      {/* Decorative backdrop elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#143A2C]/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1D4F3D]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#143A2C] border border-[#1D4F3D] text-[#CDAD7F] text-xs font-semibold uppercase tracking-wider">
            Patient-Centered Philosophy
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white">
            Care designed around your peace of mind.
          </h2>
          <p className="text-stone-300 text-base sm:text-lg leading-relaxed">
            We understand that visiting the dentist can bring anxiety. Every
            protocol in our clinic is built around gentle comfort, rigorous
            hygiene, and respectful communication.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {clinicData.experiencePillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#143A2C]/70 border border-[#1D4F3D] hover:border-[#BD9865]/50 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#081B13] flex items-center justify-center border border-[#1D4F3D] group-hover:scale-110 transition-transform">
                  {getPillarIcon(pillar.icon)}
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#CDAD7F]">
                  {pillar.summary}
                </p>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#1D4F3D]/60 flex items-center gap-1.5 text-[11px] text-[#CDAD7F]">
                <Check className="w-3.5 h-3.5" />
                <span>Standard across all appointments</span>
              </div>
            </div>
          ))}
        </div>

        {/* The Patient Journey Steps */}
        <div className="bg-[#081B13] border border-[#1D4F3D] rounded-3xl p-8 sm:p-12">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase tracking-wider text-[#BD9865] font-semibold">
              The AP Dental Experience
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
              What to expect during your appointment:
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {journeySteps.map((step, idx) => (
              <div key={idx} className="relative space-y-3">
                <span className="font-serif text-3xl font-bold text-[#BD9865]/80">
                  {step.step}
                </span>
                <h4 className="text-base font-semibold text-white">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
