"use client";

import React from "react";
import { clinicData } from "@/config/clinicData";
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  ExternalLink,
  Car,
  Accessibility,
  FileEdit,
} from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F3EEE4]/60 border-t border-[#E9E1D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6EDE8] border border-[#CCD9CF] text-[#143A2C] text-xs font-semibold uppercase tracking-wider">
            Location & Hours
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0E291E] font-medium tracking-tight">
            Convenient, welcoming, and easy to reach.
          </h2>
          <p className="text-[#38433F] text-base sm:text-lg leading-relaxed">
            Located in a quiet medical pavilion with dedicated patient parking and ground-floor accessibility.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Contact Cards & Opening Hours */}
          <div className="lg:col-span-6 space-y-6">
            {/* Contact details card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#CCD9CF] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b pb-4 border-[#F3EEE4]">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0E291E]">
                  Clinic Contact Details
                </h3>
                <span className="text-[11px] font-semibold text-[#BD9865] bg-[#FBF9F5] px-2.5 py-1 rounded-md border border-[#E9E1D2]">
                  Central Reception
                </span>
              </div>

              <div className="space-y-4">
                {/* Physical Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E6EDE8] flex items-center justify-center text-[#0E291E] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-[#BD9865]" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#5F6C67] uppercase tracking-wider block">
                      Physical Location
                    </span>
                    <p className="text-sm font-bold text-[#0E291E] mt-0.5">
                      {clinicData.contact.addressLine1}
                    </p>
                    <p className="text-xs text-[#38433F]">
                      {clinicData.contact.addressLine2}
                    </p>
                    <p className="text-xs text-[#5F6C67] mt-0.5">
                      {clinicData.contact.cityStateZip}
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E6EDE8] flex items-center justify-center text-[#0E291E] shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-[#BD9865]" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#5F6C67] uppercase tracking-wider block">
                      Direct Telephone
                    </span>
                    <a
                      href={`tel:${clinicData.contact.phoneRaw}`}
                      className="text-base font-bold text-[#0E291E] hover:text-[#BD9865] transition-colors mt-0.5 block"
                    >
                      {clinicData.contact.phoneDisplay}
                    </a>
                    <span className="text-[11px] text-[#5F6C67]">
                      {clinicData.contact.emergencyNote}
                    </span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#5F6C67] uppercase tracking-wider block">
                      WhatsApp Messaging
                    </span>
                    <a
                      href={`https://wa.me/${clinicData.contact.whatsappRaw}?text=${encodeURIComponent(
                        "Hello AP Dental Care, I have an enquiry about scheduling an appointment."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-emerald-800 hover:text-emerald-900 transition-colors mt-0.5 flex items-center gap-1.5"
                    >
                      <span>{clinicData.contact.whatsappDisplay}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                    </a>
                    <span className="text-[11px] text-[#5F6C67]">
                      Quick responses for booking enquiries & rescheduling
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E6EDE8] flex items-center justify-center text-[#0E291E] shrink-0 mt-0.5">
                    <Mail className="w-5 h-5 text-[#BD9865]" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#5F6C67] uppercase tracking-wider block">
                      Email Communication
                    </span>
                    <a
                      href={`mailto:${clinicData.contact.email}`}
                      className="text-sm font-bold text-[#0E291E] hover:underline mt-0.5 block"
                    >
                      {clinicData.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours Schedule Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#CCD9CF] shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-4 border-[#F3EEE4]">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#BD9865]" />
                  <h3 className="font-serif text-xl font-bold text-[#0E291E]">
                    Operating Hours
                  </h3>
                </div>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Open Today
                </span>
              </div>

              <div className="divide-y divide-[#F3EEE4] text-sm">
                {clinicData.hours.map((schedule, idx) => (
                  <div
                    key={idx}
                    className="py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="font-medium text-[#38433F]">
                      {schedule.day}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        schedule.status === "closed"
                          ? "text-rose-700 bg-rose-50 px-2 py-0.5 rounded"
                          : schedule.status === "limited"
                          ? "text-[#BD9865] bg-[#FBF9F5] px-2 py-0.5 rounded border border-[#E9E1D2]"
                          : "text-[#0E291E]"
                      }`}
                    >
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Map Placeholder & Arrival Guide */}
          <div className="lg:col-span-6 space-y-6">
            {/* Map visual showcase */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#CCD9CF] shadow-sm flex flex-col">
              <div className="relative h-80 w-full bg-[#E6EDE8] flex flex-col items-center justify-center p-6 text-center border-b border-[#CCD9CF]">
                {/* Simulated architectural map grid */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#143A2C_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Map Pin Marker */}
                <div className="relative z-10 flex flex-col items-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#0E291E] text-white flex items-center justify-center shadow-2xl border-2 border-[#BD9865] animate-bounce">
                    <MapPin className="w-7 h-7 text-[#CDAD7F]" />
                  </div>

                  <div className="bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-[#CCD9CF] max-w-xs">
                    <p className="font-serif font-bold text-sm text-[#0E291E]">
                      {clinicData.name}
                    </p>
                    <p className="text-[11px] text-[#5F6C67] mt-0.5">
                      {clinicData.contact.addressLine1}
                    </p>
                  </div>
                </div>

                {/* Open in Google Maps button */}
                <div className="absolute bottom-4 right-4 z-10">
                  <a
                    href={clinicData.contact.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0E291E] text-white text-xs font-semibold hover:bg-[#143A2C] transition-colors shadow"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#BD9865]" />
                  </a>
                </div>
              </div>

              {/* Arrival Amenities & Accessibility */}
              <div className="p-6 sm:p-7 space-y-4 bg-white">
                <h4 className="font-serif font-bold text-base text-[#0E291E]">
                  Visiting the Clinic
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#FBF9F5] border border-[#E9E1D2] flex items-start gap-2.5">
                    <Car className="w-4 h-4 text-[#BD9865] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#0E291E] block">
                        Reserved Parking
                      </span>
                      <span className="text-[#5F6C67]">
                        Designated patient parking bays in front of the building.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FBF9F5] border border-[#E9E1D2] flex items-start gap-2.5">
                    <Accessibility className="w-4 h-4 text-[#BD9865] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#0E291E] block">
                        Full Accessibility
                      </span>
                      <span className="text-[#5F6C67]">
                        Wheelchair-accessible ramp and automatic entrance doors.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Clearly Marked Editable Customization Callout */}
                <div className="p-3.5 rounded-xl bg-[#F2F5F3] border border-[#CCD9CF] flex items-start gap-2.5 text-xs text-[#38433F]">
                  <FileEdit className="w-4 h-4 text-[#BD9865] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#0E291E]">
                      Client Presentation Note:
                    </span>
                    <p className="text-[11px] text-[#5F6C67] mt-0.5">
                      All address lines, telephone links, and map coordinates are centralized in `src/config/clinicData.ts` and can be adjusted to the exact clinic premises.
                    </p>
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
