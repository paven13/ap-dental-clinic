"use client";

import React from "react";
import { clinicData } from "@/config/clinicData";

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

  return (
    <section
      id="experience"
      className="py-20 lg:py-28 bg-[#183D2E] text-[#FAF8F4] border-b border-[#112A20]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Philosophy & Care Standards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D2B48C] font-semibold">
                Patient-Centered Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight tracking-tight">
                Care designed around your peace of mind.
              </h2>
              <p className="text-sm sm:text-base text-[#D7E0DC] leading-relaxed">
                We understand that visiting the dentist can bring anxiety. Every
                protocol in our clinic is built around gentle comfort, rigorous
                hygiene, and respectful communication.
              </p>
            </div>

            <div className="border-t border-white/15 divide-y divide-white/15">
              {clinicData.experiencePillars.map((pillar, idx) => (
                <div key={idx} className="py-4 space-y-1">
                  <h3 className="font-serif text-lg text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#D7E0DC] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: The Patient Journey Ledger */}
          <div className="lg:col-span-7 bg-[#112A20] border border-white/15 p-7 sm:p-10 space-y-6">
            <div className="space-y-1.5 border-b border-white/15 pb-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#D2B48C] font-semibold">
                What to Expect
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                Your appointment, step by step
              </h3>
            </div>

            <div className="divide-y divide-white/15">
              {journeySteps.map((item) => (
                <div
                  key={item.step}
                  className="py-5 first:pt-2 last:pb-0 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-sm text-[#D2B48C]">
                    {item.step}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1">
                    <h4 className="text-base font-medium text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#D7E0DC] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
