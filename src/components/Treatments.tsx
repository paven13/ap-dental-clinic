"use client";

import React, { useState } from "react";
import { clinicData, Treatment } from "@/config/clinicData";
import { ArrowRight, X } from "lucide-react";

interface TreatmentsProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

export function Treatments({ onSelectTreatment }: TreatmentsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeModalTreatment, setActiveModalTreatment] =
    useState<Treatment | null>(null);

  const categories = [
    { id: "all", label: "All Treatments" },
    { id: "preventive", label: "Preventive" },
    { id: "restorative", label: "Restorative" },
    { id: "cosmetic", label: "Cosmetic & Orthodontics" },
  ];

  const filteredTreatments = clinicData.treatments.filter((t) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "preventive")
      return t.id === "general-dentistry" || t.id === "teeth-cleaning";
    if (selectedCategory === "restorative")
      return t.id === "root-canal" || t.id === "dental-implants";
    if (selectedCategory === "cosmetic")
      return t.id === "braces-aligners" || t.id === "teeth-whitening";
    return true;
  });

  return (
    <section
      id="treatments"
      className="py-20 lg:py-28 bg-[#FAF8F4] border-b border-[#DDD8CE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header: Left-aligned editorial + underline filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DDD8CE]">
          <div className="max-w-xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7A4C] font-semibold">
              Clinical Treatments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#16211D] font-normal leading-tight tracking-tight">
              Comprehensive dentistry with an emphasis on comfort.
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-6 text-sm"
            role="tablist"
            aria-label="Filter treatments by category"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`pb-1.5 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? "border-[#183D2E] text-[#16211D] font-semibold"
                      : "border-transparent text-[#4A5752] hover:text-[#16211D]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Ruled Index Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-l border-[#DDD8CE]">
          {filteredTreatments.map((treatment, idx) => (
            <article
              key={treatment.id}
              className="p-7 sm:p-9 border-r border-b border-[#DDD8CE] flex flex-col justify-between gap-6 bg-[#FAF8F4] hover:bg-[#F5F2EC] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.15em] text-[#4A5752]">
                  <span>{treatment.category}</span>
                  <span className="font-mono text-[#9C7A4C]">
                    0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-normal text-[#16211D]">
                    {treatment.title}
                  </h3>
                  <p className="text-sm text-[#183D2E] font-medium mt-1">
                    {treatment.tagline}
                  </p>
                </div>

                <p className="text-sm text-[#4A5752] leading-relaxed">
                  {treatment.description}
                </p>

                <ul className="space-y-1.5 pt-2 text-xs text-[#16211D]">
                  {treatment.details.map((detail, i) => (
                    <li key={i} className="flex items-baseline gap-2.5">
                      <span className="text-[#9C7A4C]" aria-hidden="true">
                        —
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#DDD8CE] flex items-center justify-between gap-4">
                <span className="text-xs text-[#4A5752]">
                  {treatment.duration}
                </span>

                <div className="flex items-center gap-5 text-xs font-medium">
                  <button
                    onClick={() => setActiveModalTreatment(treatment)}
                    className="text-[#4A5752] hover:text-[#16211D] underline underline-offset-4 cursor-pointer"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => onSelectTreatment(treatment.title)}
                    className="text-[#183D2E] hover:text-[#112A20] inline-flex items-center gap-1.5 cursor-pointer group"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Initial Examination Strip */}
        <div className="mt-12 p-7 sm:p-9 bg-[#F2EFE9] border border-[#DDD8CE] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="font-serif text-xl sm:text-2xl text-[#16211D]">
              Unsure which treatment is right for you?
            </h3>
            <p className="text-sm text-[#4A5752]">
              Schedule an initial dental examination. We assess your oral health
              with digital imaging and walk through every option openly.
            </p>
          </div>
          <button
            onClick={() => onSelectTreatment("Comprehensive General Dentistry")}
            className="shrink-0 px-6 py-3 bg-[#183D2E] hover:bg-[#112A20] text-[#FAF8F4] text-sm font-medium transition-colors cursor-pointer"
          >
            Book Initial Examination
          </button>
        </div>
      </div>

      {/* Treatment Details Modal */}
      {activeModalTreatment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16211D]/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
        >
          <div className="bg-[#FAF8F4] max-w-xl w-full p-7 sm:p-9 relative border border-[#DDD8CE] shadow-xl space-y-6">
            <button
              onClick={() => setActiveModalTreatment(null)}
              className="absolute top-6 right-6 p-1.5 text-[#4A5752] hover:text-[#16211D] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1.5 pr-8">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9C7A4C] font-semibold">
                {activeModalTreatment.category}
              </p>
              <h3
                id="treatment-modal-title"
                className="font-serif text-2xl sm:text-3xl text-[#16211D]"
              >
                {activeModalTreatment.title}
              </h3>
              <p className="text-sm text-[#183D2E] font-medium">
                {activeModalTreatment.tagline}
              </p>
            </div>

            <p className="text-sm text-[#4A5752] leading-relaxed">
              {activeModalTreatment.description}
            </p>

            <div className="py-4 border-y border-[#DDD8CE] space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#16211D]">
                What this treatment involves
              </h4>
              <ul className="space-y-2">
                {activeModalTreatment.details.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-2.5 text-sm text-[#16211D]"
                  >
                    <span className="text-[#9C7A4C]" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[#4A5752] uppercase tracking-wider block">
                  Estimated Duration
                </span>
                <span className="font-medium text-[#16211D] mt-1 block text-sm">
                  {activeModalTreatment.duration}
                </span>
              </div>
              <div>
                <span className="text-[#4A5752] uppercase tracking-wider block">
                  Suitability
                </span>
                <span className="font-medium text-[#16211D] mt-1 block text-sm">
                  {activeModalTreatment.suitability}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-4 pt-2">
              <button
                onClick={() => setActiveModalTreatment(null)}
                className="px-5 py-2.5 border border-[#DDD8CE] text-sm text-[#4A5752] hover:text-[#16211D] cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const title = activeModalTreatment.title;
                  setActiveModalTreatment(null);
                  onSelectTreatment(title);
                }}
                className="px-6 py-2.5 bg-[#183D2E] hover:bg-[#112A20] text-[#FAF8F4] text-sm font-medium cursor-pointer"
              >
                Request Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
