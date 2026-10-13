"use client";

import React, { useState } from "react";
import { clinicData } from "@/config/clinicData";
import {
  Calendar,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Heart,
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

  return (
    <section id="appointment" className="py-20 lg:py-28 bg-[#FBF9F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0E291E] rounded-3xl overflow-hidden shadow-2xl border border-[#143A2C]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Context, Reassurance & Direct Contact */}
            <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 text-white flex flex-col justify-between space-y-8 bg-gradient-to-br from-[#0E291E] to-[#081B13]">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#143A2C] border border-[#1D4F3D] text-[#CDAD7F] text-xs font-semibold uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5 text-[#BD9865]" />
                  Appointments & Enquiries
                </div>

                <div className="space-y-3">
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-white leading-tight">
                    Schedule your visit with unhurried care.
                  </h2>
                  <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                    Take the first step toward healthy, confident smiles. Select
                    your preferred treatment and time, or reach out to our team directly.
                  </p>
                </div>

                {/* Direct quick contact links */}
                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:${clinicData.contact.phoneRaw}`}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#143A2C]/80 border border-[#1D4F3D] hover:border-[#BD9865] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0E291E] flex items-center justify-center text-[#BD9865] shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-stone-300 block">
                        Telephone Reception
                      </span>
                      <span className="text-sm font-bold text-white group-hover:text-[#CDAD7F] transition-colors">
                        {clinicData.contact.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${clinicData.contact.whatsappRaw}?text=${encodeURIComponent(
                      "Hello AP Dental Care, I would like to enquire about appointment availability."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#143A2C]/80 border border-[#1D4F3D] hover:border-emerald-500 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-emerald-950 flex items-center justify-center text-emerald-400 shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-stone-300 block">
                        Direct WhatsApp
                      </span>
                      <span className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {clinicData.contact.whatsappDisplay}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Clinic Comfort Commitment */}
              <div className="p-4 rounded-2xl bg-[#081B13] border border-[#1D4F3D] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#CDAD7F]">
                  <Heart className="w-4 h-4 text-[#BD9865]" />
                  <span>Our Comfort Commitment</span>
                </div>
                <p className="text-xs text-stone-300 leading-normal">
                  Anxious about dental visits? Mention it in your notes. We allocate extra time to ensure your visit proceeds completely stress-free.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Appointment Request Form */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 bg-white text-[#1A221F] flex flex-col justify-center">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#0E291E]">
                      Request an Appointment
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5F6C67] mt-1">
                      Our front desk will contact you promptly to confirm your scheduled slot.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Patient Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="patient-name"
                        className="text-xs font-semibold text-[#0E291E] block"
                      >
                        Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Eleanor Vance"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#0E291E] focus:ring-1 focus:ring-[#0E291E] outline-none transition-all bg-[#FBF9F5]"
                      />
                    </div>

                    {/* Contact Phone */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="patient-phone"
                        className="text-xs font-semibold text-[#0E291E] block"
                      >
                        Phone Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +1 (555) 000-0000"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#0E291E] focus:ring-1 focus:ring-[#0E291E] outline-none transition-all bg-[#FBF9F5]"
                      />
                    </div>
                  </div>

                  {/* Treatment Choice */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="treatment-select"
                      className="text-xs font-semibold text-[#0E291E] block"
                    >
                      Desired Treatment or Service
                    </label>
                    <select
                      id="treatment-select"
                      value={selectedTreatment}
                      onChange={(e) => onTreatmentChange(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#0E291E] focus:ring-1 focus:ring-[#0E291E] outline-none transition-all bg-[#FBF9F5]"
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

                  {/* Date & Time Preferences */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="preferred-day"
                        className="text-xs font-semibold text-[#0E291E] block"
                      >
                        Preferred Day / Date
                      </label>
                      <input
                        id="preferred-day"
                        type="text"
                        value={preferredDay}
                        onChange={(e) => setPreferredDay(e.target.value)}
                        placeholder="e.g. Tuesday or Earliest available"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#0E291E] focus:ring-1 focus:ring-[#0E291E] outline-none transition-all bg-[#FBF9F5]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="preferred-time"
                        className="text-xs font-semibold text-[#0E291E] block"
                      >
                        Preferred Time of Day
                      </label>
                      <select
                        id="preferred-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#0E291E] focus:ring-1 focus:ring-[#0E291E] outline-none transition-all bg-[#FBF9F5]"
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

                  {/* Notes / Requests */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="patient-notes"
                      className="text-xs font-semibold text-[#0E291E] block"
                    >
                      Special Notes, Comfort Requests, or Questions (Optional)
                    </label>
                    <textarea
                      id="patient-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Sensitive to cold air, previous dental anxiety, or specific tooth discomfort..."
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#0E291E] focus:ring-1 focus:ring-[#0E291E] outline-none transition-all bg-[#FBF9F5]"
                    />
                  </div>

                  {/* Form Submission Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 px-6 rounded-xl bg-[#0E291E] hover:bg-[#143A2C] text-white text-sm font-semibold transition-all shadow hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-[#BD9865]" />
                      <span>Submit Appointment Request</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="py-3.5 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      title="Send booking request directly via WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Book on WhatsApp</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-[#5F6C67] text-center sm:text-left">
                    Note: Your appointment request is processed by reception during working hours. For urgent pain triage, please telephone directly.
                  </p>
                </form>
              ) : (
                /* Success Confirmation State */
                <div className="p-6 sm:p-8 rounded-2xl bg-[#F2F5F3] border border-[#CCD9CF] space-y-6 text-center sm:text-left animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-serif text-2xl font-bold text-[#0E291E]">
                        Appointment Request Received
                      </h4>
                      <p className="text-xs text-[#5F6C67]">
                        Thank you, {name}. Our front desk will reach out shortly to finalize your time.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-[#CCD9CF] space-y-2 text-xs text-[#38433F]">
                    <div className="flex justify-between border-b pb-1.5 border-stone-100">
                      <span className="text-[#5F6C67]">Treatment:</span>
                      <span className="font-semibold text-[#0E291E]">{selectedTreatment}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5 border-stone-100">
                      <span className="text-[#5F6C67]">Phone:</span>
                      <span className="font-semibold text-[#0E291E]">{phone}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5 border-stone-100">
                      <span className="text-[#5F6C67]">Time Preference:</span>
                      <span className="font-semibold text-[#0E291E]">
                        {preferredDay || "Flexible day"} ({preferredTime})
                      </span>
                    </div>
                    {notes && (
                      <div className="pt-1">
                        <span className="text-[#5F6C67] block">Notes:</span>
                        <span className="italic text-[#0E291E]">{notes}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleWhatsAppDirect}
                      className="flex-1 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Direct WhatsApp Confirmation</span>
                    </button>
                    <button
                      onClick={handleReset}
                      className="py-3 px-4 rounded-xl border border-stone-300 text-stone-700 hover:bg-white text-xs sm:text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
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
      </div>
    </section>
  );
}
