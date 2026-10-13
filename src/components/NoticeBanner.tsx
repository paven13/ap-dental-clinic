"use client";

import React, { useState } from "react";
import { clinicData } from "@/config/clinicData";
import { X, Edit3 } from "lucide-react";

export function NoticeBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (!clinicData.demoNotice.enabled || dismissed) return null;

  return (
    <div className="bg-[#143A2C] text-[#FBF9F5] border-b border-[#1D4F3D] px-4 py-2 text-xs md:text-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[10px] bg-[#BD9865] text-[#081B13] px-2 py-0.5 rounded-full">
            <Edit3 className="w-3 h-3" />
            {clinicData.demoNotice.badgeText}
          </span>
          <span className="text-stone-200">
            {clinicData.demoNotice.message}
          </span>
          <span className="text-[#CDAD7F] hidden lg:inline">
            • {clinicData.demoNotice.callout}
          </span>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-stone-300 hover:text-white p-1 transition-colors rounded hover:bg-[#1D4F3D]/50 cursor-pointer"
          aria-label="Dismiss demo notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
