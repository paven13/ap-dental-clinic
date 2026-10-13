"use client";

import React from "react";
import Image from "next/image";
import { clinicData } from "@/config/clinicData";
import { FileEdit } from "lucide-react";

export function AboutClinic() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FBF9F5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Editorial Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Consultation Room Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-stone-200">
                <Image
                  src="/images/clinic_consultation.jpg"
                  alt="AP Dental Care peaceful consultation space with warm wood architectural details"
                  fill
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/40">
                  <p className="text-xs font-semibold text-[#0E291E]">
                    Consultation & Examination Suite
                  </p>
                  <p className="text-[10px] text-[#5F6C67]">
                    Spacious, private, and designed for open discussion
                  </p>
                </div>
              </div>

              {/* Inset Doctor Portrait / Team Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-10 sm:-right-8 bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-[#CCD9CF] max-w-xs flex items-center gap-3.5">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-stone-200 bg-stone-100">
                  <Image
                    src="/images/clinic_doctor.jpg"
                    alt="Dental practitioner portrait placeholder"
                    fill
                    className="object-cover object-top"
                    sizes="56px"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#BD9865]">
                      Clinical Team
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-[#0E291E]">
                    Dedicated Care Professionals
                  </h4>
                  <p className="text-[11px] text-[#5F6C67]">
                    Continuous professional development
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Approach */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6EDE8] border border-[#CCD9CF] text-[#143A2C] text-xs font-semibold uppercase tracking-wider">
                About the Clinic
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0E291E] font-medium leading-[1.2] tracking-tight">
                {clinicData.about.heading}
              </h2>
              <p className="text-base text-[#BD9865] font-medium">
                {clinicData.about.subheading}
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#38433F] leading-relaxed font-normal">
              {clinicData.about.storyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {clinicData.about.values.map((v, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white border border-[#E9E1D2] shadow-sm hover:border-[#CCD9CF] transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#E6EDE8] text-[#143A2C] flex items-center justify-center font-bold text-xs mb-2">
                    0{idx + 1}
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#0E291E]">
                    {v.label}
                  </h4>
                  <p className="text-xs text-[#5F6C67] mt-1 leading-normal">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Clearly Marked Editable Staff Placeholder Notice */}
            <div className="p-4 rounded-xl bg-[#F3EEE4] border border-[#E9E1D2] flex items-start gap-3 text-xs text-[#445B4E]">
              <FileEdit className="w-4 h-4 text-[#BD9865] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#0E291E] block">
                  Staff & Qualifications Notice (Demo Placeholder):
                </span>
                <span className="text-[#5F6C67]">
                  {clinicData.about.clinicianPlaceholderNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
