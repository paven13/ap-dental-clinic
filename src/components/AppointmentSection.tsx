"use client";

import React, { useState } from "react";
import { clinicData } from "@/config/clinicData";
import {
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

interface AppointmentSectionProps {
  selectedTreatment: string;
  onTreatmentChange: (treatmentTitle: string) => void;
}

export function AppointmentSection({
  selectedTreatment,
  onTreatmentChange,
}: AppointmentSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDay, setPreferredDay] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning (08:30 – 12:00)");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMessage("Please provide both your name and contact phone number.");
      return;
    }
    setErrorMessage("");
    setIsSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    const text = `Hello ${clinicData.name}, I would like to book an appointment.\n\nName: ${name || "[Patient Name]"}\nPhone: ${phone || "[Patient Phone]"}\nTreatment: ${selectedTreatment}\nPreferred Time: ${preferredDay || "Any day"} - ${preferredTime}\nNotes: ${notes || "None"}`;
    const url = `https://wa.me/${clinicData.contact.whatsappRaw}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setNotes("");
    setIsSubmitted(false);
  };

  const inputClassName =
    "w-full px-3.5 py-2.5 border border-[#CCC5B8] bg-[#FAF8F4] text-sm text-[#16211D] placeholder:text-[#7A8480] focus:border-[#183D2E] focus:bg-white outline-none transition-colors";

  return (
    <section
      id="appointment"
      className="py-20 lg:py-28 bg-[#FAF8F4] border-b border-[#DDD8CE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Context & Reassurance */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7A4C] font-semibold">
                Appointments & Enquiries
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#16211D] font-normal leading-tight tracking-tight">
                Schedule your visit with unhurried care.
              </h2>
              <p className="text-sm sm:text-base text-[#4A5752] leading-relaxed">
                Select your preferred treatment and time window. Our reception
                team will follow up to confirm your appointment slot.
              </p>
            </div>

            {(clinicData.contact.phoneRaw || clinicData.contact.whatsappRaw) && (
              <div className="border-t border-[#DDD8CE] divide-y divide-[#DDD8CE]">
                {clinicData.contact.phoneRaw && (
                  <a
                    href={`tel:${clinicData.contact.phoneRaw}`}
                    className="py-4 flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#4A5752] block">
                        Telephone Reception
                      </span>
                      <span className="text-sm font-medium text-[#16211D] group-hover:text-[#183D2E]">
                        {clinicData.contact.phoneDisplay}
                      </span>
                    </div>
                    <Phone className="w-4 h-4 text-[#9C7A4C]" />
                  </a>
                )}

                {clinicData.contact.whatsappRaw && (
                  <a
                    href={`https://wa.me/${clinicData.contact.whatsappRaw}?text=${encodeURIComponent(
                      "Hello AP Dental Care, I would like to enquire about appointment availability."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#4A5752] block">
                        Direct WhatsApp
                      </span>
                      <span className="text-sm font-medium text-[#16211D] group-hover:text-[#183D2E]">
                        {clinicData.contact.whatsappDisplay}
                      </span>
                    </div>
                    <MessageCircle className="w-4 h-4 text-[#183D2E]" />
                  </a>
                )}
              </div>
            )}

            <div className="border-l-2 border-[#9C7A4C] pl-4 py-1 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16211D]">
                Comfort Commitment
              </p>
              <p className="text-xs text-[#4A5752] leading-relaxed">
                Anxious about dental visits? Let us know in your notes so we can
                allocate extra time for your appointment.
              </p>
            </div>
          </div>

          {/* Right Column: Appointment Request Form */}
          <div className="lg:col-span-7 bg-white border border-[#DDD8CE] p-7 sm:p-10">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-[#DDD8CE] pb-4">
                  <h3 className="font-serif text-2xl text-[#16211D]">
                    Request an Appointment
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5752] mt-1">
                    Our front desk will contact you promptly to confirm your
                    scheduled slot.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="patient-name"
                      className="text-xs font-medium text-[#16211D] block"
                    >
                      Full Name <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className={inputClassName}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="patient-phone"
                      className="text-xs font-medium text-[#16211D] block"
                    >
                      Phone Number <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your phone number"
                      className={inputClassName}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="treatment-select"
                    className="text-xs font-medium text-[#16211D] block"
                  >
                    Desired Treatment or Service
                  </label>
                  <select
                    id="treatment-select"
                    value={selectedTreatment}
                    onChange={(e) => onTreatmentChange(e.target.value)}
                    className={inputClassName}
                  >
                    {clinicData.treatments.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title} ({t.category})
                      </option>
                    ))}
                    <option value="Comprehensive General Dentistry">
                      Comprehensive General Dentistry
                    </option>
                    <option value="Urgent Dental Ache / Triage">
                      Urgent Dental Discomfort / Same-day Triage
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="preferred-day"
                      className="text-xs font-medium text-[#16211D] block"
                    >
                      Preferred Day / Date
                    </label>
                    <input
                      id="preferred-day"
                      type="text"
                      value={preferredDay}
                      onChange={(e) => setPreferredDay(e.target.value)}
                      placeholder="e.g. Tuesday or Earliest available"
                      className={inputClassName}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="preferred-time"
                      className="text-xs font-medium text-[#16211D] block"
                    >
                      Preferred Time of Day
                    </label>
                    <select
                      id="preferred-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className={inputClassName}
                    >
                      <option value="Morning (08:30 – 12:00)">
                        Morning (08:30 – 12:00)
                      </option>
                      <option value="Afternoon (12:00 – 15:00)">
                        Afternoon (12:00 – 15:00)
                      </option>
                      <option value="Late Afternoon (15:00 – 18:00)">
                        Late Afternoon (15:00 – 18:00)
                      </option>
                      <option value="Saturday Morning (09:00 – 13:00)">
                        Saturday Morning (09:00 – 13:00)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="patient-notes"
                    className="text-xs font-medium text-[#16211D] block"
                  >
                    Notes or Comfort Requests (Optional)
                  </label>
                  <textarea
                    id="patient-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any sensitivities, dental anxiety, or specific discomfort..."
                    className={inputClassName}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 px-6 bg-[#183D2E] hover:bg-[#112A20] text-[#FAF8F4] text-sm font-medium tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Appointment Request</span>
                  </button>

                  {clinicData.contact.whatsappRaw && (
                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="py-3.5 px-5 border border-[#183D2E] text-[#183D2E] hover:bg-[#F2EFE9] text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Book via WhatsApp</span>
                    </button>
                  )}
                </div>

                <p className="text-[11px] text-[#4A5752]">
                  Requests are reviewed by reception during working hours.
                </p>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex items-start gap-3 pb-4 border-b border-[#DDD8CE]">
                  <CheckCircle2 className="w-6 h-6 text-[#183D2E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-2xl text-[#16211D]">
                      Appointment Request Received
                    </h4>
                    <p className="text-sm text-[#4A5752] mt-1">
                      Thank you, {name}. Our front desk will reach out shortly
                      to confirm your time.
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-[#DDD8CE] border-y border-[#DDD8CE] text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#4A5752]">Treatment</span>
                    <span className="font-medium text-[#16211D] text-right">
                      {selectedTreatment}
                    </span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#4A5752]">Phone</span>
                    <span className="font-medium text-[#16211D]">{phone}</span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#4A5752]">Time Preference</span>
                    <span className="font-medium text-[#16211D] text-right">
                      {preferredDay || "Flexible day"} ({preferredTime})
                    </span>
                  </div>
                  {notes && (
                    <div className="py-3 space-y-1">
                      <span className="text-[#4A5752] block">Notes</span>
                      <span className="text-[#16211D] block">{notes}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  {clinicData.contact.whatsappRaw && (
                    <button
                      onClick={handleWhatsAppDirect}
                      className="flex-1 py-3 px-4 bg-[#183D2E] hover:bg-[#112A20] text-[#FAF8F4] text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </button>
                  )}
                  <button
                    onClick={handleReset}
                    className="py-3 px-5 border border-[#CCC5B8] text-[#16211D] hover:bg-[#F2EFE9] text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>New Request</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
