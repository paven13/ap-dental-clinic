"use client";

import React from "react";
import { clinicData } from "@/config/clinicData";
import { ExternalLink } from "lucide-react";

export function ContactSection() {
  const hasContactDetails = Boolean(
    clinicData.contact.addressLine1 ||
      clinicData.contact.addressLine2 ||
      clinicData.contact.cityStateZip ||
      clinicData.contact.phoneRaw ||
      clinicData.contact.whatsappRaw ||
      clinicData.contact.email
  );

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F2EFE9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl space-y-3 pb-12 border-b border-[#DDD8CE]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7A4C] font-semibold">
            Hours & Location
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#16211D] font-normal leading-tight tracking-tight">
            Convenient, calm, and easy to reach.
          </h2>
          <p className="text-sm sm:text-base text-[#4A5752] leading-relaxed">
            Dedicated patient parking and ground-floor accessibility for a
            stress-free arrival.
          </p>
        </div>

        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Operating Hours */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif text-2xl text-[#16211D]">
              Operating Hours
            </h3>

            <div className="border-t border-[#DDD8CE] divide-y divide-[#DDD8CE] text-sm">
              {clinicData.hours.map((schedule, idx) => (
                <div
                  key={idx}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <span className="text-[#16211D] font-medium">
                    {schedule.day}
                  </span>
                  <span
                    className={
                      schedule.status === "closed"
                        ? "text-[#4A5752]"
                        : "text-[#16211D] font-medium"
                    }
                  >
                    {schedule.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Contact & Arrival Details */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#16211D]">
                Clinic & Arrival Information
              </h3>

              {hasContactDetails ? (
                <div className="border-t border-[#DDD8CE] divide-y divide-[#DDD8CE] text-sm">
                  {(clinicData.contact.addressLine1 ||
                    clinicData.contact.addressLine2 ||
                    clinicData.contact.cityStateZip) && (
                    <div className="py-3.5 flex justify-between gap-4">
                      <span className="text-[#4A5752]">Address</span>
                      <div className="text-right text-[#16211D]">
                        {clinicData.contact.addressLine1 && (
                          <p className="font-medium">
                            {clinicData.contact.addressLine1}
                          </p>
                        )}
                        {clinicData.contact.addressLine2 && (
                          <p>{clinicData.contact.addressLine2}</p>
                        )}
                        {clinicData.contact.cityStateZip && (
                          <p className="text-xs text-[#4A5752]">
                            {clinicData.contact.cityStateZip}
                          </p>
                        )}
                        {clinicData.contact.googleMapsSearchUrl && (
                          <a
                            href={clinicData.contact.googleMapsSearchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#183D2E] underline underline-offset-4 mt-1.5"
                          >
                            <span>View on Google Maps</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {clinicData.contact.phoneRaw && (
                    <div className="py-3.5 flex justify-between gap-4">
                      <span className="text-[#4A5752]">Telephone</span>
                      <a
                        href={`tel:${clinicData.contact.phoneRaw}`}
                        className="font-medium text-[#16211D] hover:text-[#183D2E]"
                      >
                        {clinicData.contact.phoneDisplay}
                      </a>
                    </div>
                  )}

                  {clinicData.contact.whatsappRaw && (
                    <div className="py-3.5 flex justify-between gap-4">
                      <span className="text-[#4A5752]">WhatsApp</span>
                      <a
                        href={`https://wa.me/${clinicData.contact.whatsappRaw}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#16211D] hover:text-[#183D2E]"
                      >
                        {clinicData.contact.whatsappDisplay}
                      </a>
                    </div>
                  )}

                  {clinicData.contact.email && (
                    <div className="py-3.5 flex justify-between gap-4">
                      <span className="text-[#4A5752]">Email</span>
                      <a
                        href={`mailto:${clinicData.contact.email}`}
                        className="font-medium text-[#16211D] hover:underline"
                      >
                        {clinicData.contact.email}
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[#4A5752] border-t border-[#DDD8CE] pt-4">
                  Please use the appointment request form above to reach our
                  reception team.
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#DDD8CE]">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#16211D]">
                  Reserved Parking
                </h4>
                <p className="text-xs text-[#4A5752] mt-1 leading-relaxed">
                  Designated patient parking bays directly in front of the
                  building.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#16211D]">
                  Full Accessibility
                </h4>
                <p className="text-xs text-[#4A5752] mt-1 leading-relaxed">
                  Wheelchair-accessible ramp and ground-floor entrance access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
