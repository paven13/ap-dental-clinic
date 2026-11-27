"use client";

import React from "react";
import Image from "next/image";
import { clinicData } from "@/config/clinicData";

export function AboutClinic() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#F2EFE9] border-b border-[#DDD8CE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Consultation Photo + Clean Inset Practitioner Block */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[4/3] w-full bg-[#EAE5DC] border border-[#DDD8CE] overflow-hidden">
              <Image
                src="/images/clinic_consultation.jpg"
                alt="AP Dental Care peaceful consultation space with warm wood architectural details"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>

            <div className="flex items-center gap-4 pt-2 border-t border-[#DDD8CE]">
              <div className="relative w-14 h-14 shrink-0 border border-[#DDD8CE] bg-[#EAE5DC] overflow-hidden">
                <Image
                  src="/images/clinic_doctor.jpg"
                  alt="Dental practitioner portrait"
                  fill
                  className="object-cover object-top"
                  sizes="56px"
                />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#9C7A4C] font-semibold">
                  Clinical Team
                </p>
                <p className="text-sm font-medium text-[#16211D]">
                  Dedicated Care Professionals
                </p>
                <p className="text-xs text-[#4A5752]">
                  Evidence-based dentistry & ongoing clinical education
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Ruled Values */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7A4C] font-semibold">
                About the Clinic
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#16211D] font-normal leading-tight tracking-tight">
                {clinicData.about.heading}
              </h2>
              <p className="text-base text-[#183D2E] font-medium">
                {clinicData.about.subheading}
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#4A5752] leading-relaxed">
              {clinicData.about.storyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Core Values: Ruled Editorial List */}
            <div className="border-t border-[#DDD8CE] divide-y divide-[#DDD8CE]">
              {clinicData.about.values.map((v, idx) => (
                <div
                  key={idx}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#9C7A4C]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-lg text-[#16211D]">
                      {v.label}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm text-[#4A5752] leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
