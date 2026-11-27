"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Treatments } from "@/components/Treatments";
import { AboutClinic } from "@/components/AboutClinic";
import { PatientExperience } from "@/components/PatientExperience";
import { AppointmentSection } from "@/components/AppointmentSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Phone } from "lucide-react";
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
      <Navbar onBookClick={handleBookClick} />

      <main className="flex-1 pb-16 sm:pb-0">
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

      <Footer />

      {/* Mobile Bottom Action Bar */}
      <aside
        aria-label="Quick contact actions"
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F4] border-t border-[#DDD8CE] px-5 py-3 flex sm:hidden items-center gap-3"
      >
        {clinicData.contact.phoneRaw && (
          <a
            href={`tel:${clinicData.contact.phoneRaw}`}
            className="flex-1 py-2.5 px-3 border border-[#CCC5B8] text-[#16211D] text-xs font-medium flex items-center justify-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-[#9C7A4C]" />
            <span>Call Reception</span>
          </a>
        )}
        <button
          onClick={handleBookClick}
          className="flex-1 py-2.5 px-3 bg-[#183D2E] text-[#FAF8F4] text-xs font-medium tracking-wide"
        >
          Book Appointment
        </button>
      </aside>
    </div>
  );
}
