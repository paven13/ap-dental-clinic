"use client";

import React, { useState } from "react";
import { NoticeBanner } from "@/components/NoticeBanner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Treatments } from "@/components/Treatments";
import { AboutClinic } from "@/components/AboutClinic";
import { PatientExperience } from "@/components/PatientExperience";
import { AppointmentSection } from "@/components/AppointmentSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Calendar, Phone } from "lucide-react";
import { clinicData } from "@/config/clinicData";

export default function HomePage() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>(
    clinicData.treatments[0]?.title || "Comprehensive General Dentistry"
  );

  const handleSelectTreatment = (treatmentTitle: string) => {
    setSelectedTreatment(treatmentTitle);
    const element = document.getElementById("appointment");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBookClick = () => {
    const element = document.getElementById("appointment");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Demo Notice Banner */}
      <NoticeBanner />

      {/* Main Sticky Navigation */}
      <Navbar onBookClick={handleBookClick} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onBookClick={handleBookClick} />
        <Treatments onSelectTreatment={handleSelectTreatment} />
        <AboutClinic />
        <PatientExperience />
        <AppointmentSection
          selectedTreatment={selectedTreatment}
          onTreatmentChange={setSelectedTreatment}
        />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Mobile Booking Bar (Visible on mobile screens) */}
      <aside
        aria-label="Quick contact actions"
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#CCD9CF] p-3 flex sm:hidden items-center justify-between gap-3 shadow-2xl"
      >
        <a
          href={`tel:${clinicData.contact.phoneRaw}`}
          className="flex-1 py-2.5 px-3 rounded-xl border border-[#CCD9CF] text-[#0E291E] text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4 text-[#BD9865]" />
          <span>Call Reception</span>
        </a>
        <button
          onClick={handleBookClick}
          className="flex-1 py-2.5 px-3 rounded-xl bg-[#0E291E] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow"
        >
          <Calendar className="w-4 h-4 text-[#BD9865]" />
          <span>Book Visit</span>
        </button>
      </aside>
    </div>
  );
}
