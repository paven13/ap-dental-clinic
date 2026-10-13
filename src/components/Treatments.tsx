"use client";

import React, { useState } from "react";
import { clinicData, Treatment } from "@/config/clinicData";
import {
  Shield,
  Sparkles,
  Activity,
  Smile,
  Layers,
  Clock,
  CheckCircle,
  ArrowRight,
  Info,
  Calendar,
  X,
} from "lucide-react";

interface TreatmentsProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

export function Treatments({ onSelectTreatment }: TreatmentsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeModalTreatment, setActiveModalTreatment] = useState<Treatment | null>(null);

  const categories = [
    { id: "all", label: "All Treatments" },
    { id: "preventive", label: "Preventive Care" },
    { id: "restorative", label: "Restorative Care" },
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

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "shield":
        return <Shield className="w-5 h-5 text-[#0E291E]" />;
      case "sparkles":
        return <Sparkles className="w-5 h-5 text-[#BD9865]" />;
      case "activity":
        return <Activity className="w-5 h-5 text-rose-800" />;
      case "smile":
        return <Smile className="w-5 h-5 text-emerald-800" />;
      case "layers":
        return <Layers className="w-5 h-5 text-[#0E291E]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#BD9865]" />;
    }
  };

  return (
    <section id="treatments" className="py-20 lg:py-28 bg-[#F3EEE4]/50 border-y border-[#E9E1D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6EDE8] border border-[#CCD9CF] text-[#143A2C] text-xs font-semibold uppercase tracking-wider">
            Clinical Treatments
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0E291E] font-medium tracking-tight">
            Comprehensive dentistry with an emphasis on comfort.
          </h2>
          <p className="text-[#38433F] text-base sm:text-lg leading-relaxed">
            From routine dental wellness to complex restorations, our treatments
            are delivered using gentle techniques and modern clinical protocols.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#0E291E] text-[#FBF9F5] shadow-sm"
                    : "bg-white text-[#38433F] hover:bg-[#E6EDE8] border border-[#CCD9CF]/80"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredTreatments.map((treatment) => (
            <div
              key={treatment.id}
              className="card-elevation bg-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between group transition-all"
            >
              <div className="space-y-4">
                {/* Header info */}
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#E6EDE8] flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(treatment.icon)}
                  </div>
                  <span className="text-[11px] font-semibold tracking-wide text-[#627E6E] bg-[#F2F5F3] px-2.5 py-1 rounded-full border border-[#CCD9CF]/50">
                    {treatment.category}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0E291E] group-hover:text-[#1D4F3D] transition-colors">
                    {treatment.title}
                  </h3>
                  <p className="text-xs text-[#BD9865] font-medium mt-1">
                    {treatment.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-[#5F6C67] leading-relaxed">
                  {treatment.description}
                </p>

                {/* Key Points */}
                <div className="space-y-2 pt-2 border-t border-[#F3EEE4]">
                  {treatment.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#38433F]">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom metadata and action */}
              <div className="pt-6 mt-6 border-t border-[#F3EEE4] space-y-3">
                <div className="flex items-center justify-between text-xs text-[#5F6C67]">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#BD9865]" />
                    <span>{treatment.duration}</span>
                  </div>
                  <button
                    onClick={() => setActiveModalTreatment(treatment)}
                    className="text-xs font-medium text-[#143A2C] hover:text-[#0E291E] underline underline-offset-2 flex items-center gap-1 cursor-pointer"
                  >
                    <Info className="w-3 h-3" />
                    <span>Details</span>
                  </button>
                </div>

                <button
                  onClick={() => onSelectTreatment(treatment.title)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#E6EDE8] hover:bg-[#0E291E] text-[#143A2C] hover:text-[#FBF9F5] text-xs font-semibold transition-all flex items-center justify-center gap-2 group/btn cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#BD9865]" />
                  <span>Book for {treatment.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom consultation note */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-[#CCD9CF] flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg font-bold text-[#0E291E]">
              Unsure which treatment is right for your smile?
            </h4>
            <p className="text-xs sm:text-sm text-[#5F6C67]">
              Schedule a comprehensive initial dental examination. We assess your oral health with digital imaging and explain every option openly.
            </p>
          </div>
          <button
            onClick={() => onSelectTreatment("Comprehensive General Dentistry")}
            className="shrink-0 px-5 py-2.5 rounded-full bg-[#0E291E] hover:bg-[#143A2C] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Book Initial Examination
          </button>
        </div>
      </div>

      {/* Treatment In-Depth Details Modal */}
      {activeModalTreatment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl border border-stone-200 space-y-6">
            <button
              onClick={() => setActiveModalTreatment(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-stone-100 text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#627E6E] bg-[#F2F5F3] px-3 py-1 rounded-full border border-[#CCD9CF]/50">
                {activeModalTreatment.category}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#0E291E]">
                {activeModalTreatment.title}
              </h3>
              <p className="text-sm font-medium text-[#BD9865]">
                {activeModalTreatment.tagline}
              </p>
            </div>

            <p className="text-sm text-[#38433F] leading-relaxed">
              {activeModalTreatment.description}
            </p>

            <div className="p-4 rounded-2xl bg-[#FBF9F5] border border-[#E9E1D2] space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E291E]">
                What this treatment involves:
              </h4>
              <ul className="space-y-2">
                {activeModalTreatment.details.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#38433F]">
                    <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-[#5F6C67] block">Estimated Duration</span>
                <span className="font-semibold text-[#0E291E] mt-0.5 block">
                  {activeModalTreatment.duration}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-[#5F6C67] block">Suitability</span>
                <span className="font-semibold text-[#0E291E] mt-0.5 block">
                  {activeModalTreatment.suitability}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  const title = activeModalTreatment.title;
                  setActiveModalTreatment(null);
                  onSelectTreatment(title);
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-[#0E291E] hover:bg-[#143A2C] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                <Calendar className="w-4 h-4 text-[#BD9865]" />
                <span>Book This Treatment</span>
              </button>
              <button
                onClick={() => setActiveModalTreatment(null)}
                className="py-3 px-4 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 text-sm font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
