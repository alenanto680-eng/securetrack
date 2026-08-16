"use client";

import React from "react";
import { Laptop, Printer, Monitor, LayoutGrid, ShieldCheck, Wrench, MoreHorizontal } from "lucide-react";

interface Step2Props {
  formData: {
    location: string;
    device: string;
    serviceType: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

export default function Step2SelectDetails({
  formData = { location: "", device: "", serviceType: "" },
  setFormData = () => {},
}: Step2Props) {
  const locations = [
    {
      name: "Kuwait",
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <g stroke="#1788A9" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="32" y1="170" x2="168" y2="170" />
            <path d="M 42,170 V 112 C 42,105 48,104 52,103 C 57,101 60,98 60,94 V 90 M 60,94 C 60,98 63,101 68,103 C 72,104 78,105 78,112 V 170" />
            <line x1="51" y1="125" x2="69" y2="125" />
            <line x1="51" y1="140" x2="69" y2="140" />
            <line x1="51" y1="155" x2="69" y2="155" />
            <path d="M 82,170 V 164 H 118 V 170" />
            <path d="M 87,164 L 94,93 M 113,164 L 106,93" />
            <circle cx="100" cy="80" r="14" />
            <line x1="87.5" y1="75" x2="112.5" y2="75" />
            <line x1="87" y1="84" x2="113" y2="84" />
            <path d="M 95,67 L 97.5,49 H 102.5 L 105,67" />
            <line x1="100" y1="49" x2="100" y2="18" />
            <path d="M 126,170 L 134,114 M 154,170 L 146,114" />
            <circle cx="140" cy="104" r="11" />
            <line x1="130.5" y1="100" x2="149.5" y2="100" />
            <line x1="130" y1="108" x2="150" y2="108" />
            <path d="M 137,94 A 3 3 0 0 1 143,94" />
            <line x1="140" y1="91" x2="140" y2="60" />
          </g>
        </svg>
      ),
    },
    {
      name: "Jahra",
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g fill="none" stroke="#1788A9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="50" y1="12" x2="50" y2="18" />
            <circle cx="50" cy="38" r="19" />
            <line x1="32" y1="32" x2="68" y2="32" />
            <line x1="31" y1="45" x2="69" y2="45" />
            <path d="M 38 45 Q 42 55 45 57" />
            <path d="M 62 45 Q 58 55 55 57" />
            <path d="M 45 45 L 45 57" />
            <path d="M 55 45 L 55 57" />
            <path d="M 50 45 L 50 57" />
            <polygon points="40,57 60,57 65,82 35,82" />
          </g>
          <g fill="#1788A9">
            <circle cx="36" cy="38" r="0.8" />
            <circle cx="63" cy="38" r="0.8" />
            <circle cx="62" cy="35" r="0.6" />
            <circle cx="49" cy="38" r="0.5" />
            <circle cx="39" cy="38.5" r="0.4" />
            <circle cx="43" cy="62" r="0.8" />
            <circle cx="57" cy="62" r="0.8" />
            <circle cx="50" cy="74" r="1.0" />
          </g>
        </svg>
      ),
    },
    {
      name: "Hawalli",
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke="#1788A9" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="25" y1="85" x2="75" y2="85" />
            <line x1="33" y1="28" x2="33" y2="15" />
            <line x1="67" y1="28" x2="67" y2="15" />
            <line x1="30" y1="85" x2="30" y2="28" />
            <path d="M 30,28 C 32,28 34,31 35,32 L 50,38" />
            <path d="M 70,28 C 68,28 66,31 65,32 L 45,40" />
            <line x1="70" y1="85" x2="70" y2="28" />
            <line x1="50" y1="38" x2="55" y2="41" />
            <line x1="45" y1="85" x2="45" y2="40" />
            <line x1="55" y1="85" x2="55" y2="41" />
            <line x1="35" y1="45" x2="35" y2="83" />
            <path d="M 36,45 H 41" strokeWidth="1.8" />
            <path d="M 36,50 H 42" strokeWidth="1.8" />
            <path d="M 36,54 H 42" strokeWidth="1.8" />
            <path d="M 36,58 H 42" strokeWidth="1.8" />
            <path d="M 36,62 H 42" strokeWidth="1.8" />
            <path d="M 36,66 H 39" strokeWidth="1.8" />
            <path d="M 36,70 H 42" strokeWidth="1.8" />
            <path d="M 36,74 H 42" strokeWidth="1.8" />
            <path d="M 36,78 H 42" strokeWidth="1.8" />
            <path d="M 36,82 H 42" strokeWidth="1.8" />
            <line x1="60" y1="47" x2="60" y2="83" />
            <path d="M 61,48 H 63" strokeWidth="1.5" />
            <path d="M 61,52 H 66" strokeWidth="1.5" />
            <path d="M 61,56 H 65" strokeWidth="1.5" />
            <path d="M 61,60 H 66" strokeWidth="1.5" />
            <path d="M 61,64 H 66" strokeWidth="1.5" />
            <path d="M 61,68 H 64" strokeWidth="1.5" />
            <path d="M 61,72 H 66" strokeWidth="1.5" />
            <path d="M 61,76 H 66" strokeWidth="1.5" />
            <path d="M 61,80 H 66" strokeWidth="1.5" />
          </g>
        </svg>
      ),
    },
    {
      name: "Farwaniyah",
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke="#1788A9" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="88" x2="86" y2="88" />
            <path d="M 18 88 V 56 Q 18 53 21 53 H 28" />
            <line x1="23" y1="75" x2="23" y2="81" />
            <path d="M 82 88 V 56 Q 82 53 79 53 H 72" />
            <line x1="77" y1="75" x2="77" y2="81" />
            <path d="M 28 88 V 26 M 36 88 V 26" />
            <rect x="25" y="21" width="14" height="5" rx="1.5" />
            <path d="M 27 21 C 27 13 37 13 37 21" />
            <line x1="32" y1="14" x2="32" y2="10" />
            <path d="M 64 88 V 26 M 72 88 V 26" />
            <rect x="61" y="21" width="14" height="5" rx="1.5" />
            <path d="M 63 21 C 63 13 73 13 73 21" />
            <line x1="68" y1="14" x2="68" y2="10" />
            <line x1="36" y1="27" x2="64" y2="27" />
            <path d="M 38 34 H 44 M 47 34 H 53 M 56 34 H 62" />
            <line x1="45" y1="54" x2="55" y2="54" />
            <path d="M 47 54 V 45 C 47 41 53 41 53 45 V 54" />
            <path d="M 41 88 V 70 Q 41 61 50 59 Q 59 61 59 70 V 88" />
          </g>
        </svg>
      ),
    },
    {
      name: "Mubarak Al-Kabeer",
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke="#1788A9" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="85" x2="88" y2="85" />
            <path d="M 20 85 V 38 M 28 85 V 38" />
            <line x1="24" y1="85" x2="24" y2="45" />
            <rect x="18" y="34" width="12" height="4" rx="1" />
            <path d="M 20 34 V 22 M 28 34 V 22" />
            <rect x="18" y="18" width="12" height="4" rx="1" />
            <path d="M 20 18 C 20 10 28 10 28 18" />
            <line x1="24" y1="10" x2="24" y2="4" />
            <path d="M 32 85 V 55 H 68 V 85" />
            <path d="M 42 85 V 70 C 42 62 58 62 58 70 V 85" />
            <path d="M 34 55 C 34 32 66 32 66 55" />
            <line x1="50" y1="36" x2="50" y2="28" />
            <path d="M 48 28 A 3 3 0 1 1 52 28" fill="#1788A9" />
            <path d="M 72 85 V 38 M 80 85 V 38" />
            <line x1="76" y1="85" x2="76" y2="45" />
            <rect x="70" y="34" width="12" height="4" rx="1" />
            <path d="M 72 34 V 22 M 80 34 V 22" />
            <rect x="70" y="18" width="12" height="4" rx="1" />
            <path d="M 72 18 C 72 10 80 10 80 18" />
            <line x1="76" y1="10" x2="76" y2="4" />
          </g>
        </svg>
      ),
    },
    {
      name: "Al-Ahmadi",
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke="#1788A9" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="10" y1="85" x2="90" y2="85" />
            <path d="M 16 85 V 50 M 24 85 V 50" />
            <line x1="20" y1="85" x2="20" y2="58" />
            <rect x="14" y="46" width="12" height="4" />
            <path d="M 16 46 V 30 M 24 46 V 30" />
            <line x1="20" y1="46" x2="20" y2="34" />
            <rect x="14" y="26" width="12" height="4" />
            <path d="M 16 26 C 16 18 24 18 24 26" />
            <line x1="20" y1="20" x2="20" y2="8" />
            <path d="M 76 85 V 50 M 84 85 V 50" />
            <line x1="80" y1="85" x2="80" y2="58" />
            <rect x="74" y="46" width="12" height="4" />
            <path d="M 76 46 V 30 M 84 46 V 30" />
            <line x1="80" y1="46" x2="80" y2="34" />
            <rect x="74" y="26" width="12" height="4" />
            <path d="M 76 26 C 76 18 84 18 84 26" />
            <line x1="80" y1="20" x2="80" y2="8" />
            <line x1="30" y1="68" x2="70" y2="68" />
            <path d="M 36 68 C 36 49 64 49 64 68" />
            <line x1="50" y1="53" x2="50" y2="48" />
            <line x1="36" y1="85" x2="36" y2="68" />
            <line x1="64" y1="85" x2="64" y2="68" />
            <path d="M 43 85 V 76 C 43 69 57 69 57 76 V 85" />
          </g>
        </svg>
      ),
    },
  ];

  const devices = [
    { name: "Laptop", icon: Laptop },
    { name: "Printer", icon: Printer },
    { name: "PC", icon: Monitor },
    { name: "Other", icon: LayoutGrid },
  ];

  const services = [
    { name: "Warranty service", icon: ShieldCheck },
    { name: "Post warranty service", icon: Wrench },
    { name: "Other", icon: MoreHorizontal },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
          Step 2: Select Location, Device & Service
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Tell us which device needs service and where we should pick it up.
        </p>
      </div>

      {/* Location Selection */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-3">
          Service Location
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {locations.map((loc) => {
            const selected = formData.location === loc.name;
            return (
              <button
                key={loc.name}
                type="button"
                onClick={() => setFormData((prev: any) => ({ ...prev, location: loc.name }))}
                className={`relative border rounded-2xl p-5 flex flex-col items-center justify-center gap-3 transition cursor-pointer ${
                  selected
                    ? "border-[#1788A9] bg-teal-50/40 shadow-xs"
                    : "border-slate-100 bg-white hover:border-slate-200"
                }`}
              >
                <div className="w-16 h-16 flex items-center justify-center">{loc.svg}</div>
                <span className="text-xs font-bold text-slate-800">{loc.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Device Selection */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-3">
          Device Type
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {devices.map((item) => {
            const IconComp = item.icon;
            const selected = formData.device === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setFormData((prev: any) => ({ ...prev, device: item.name }))}
                className={`relative border rounded-2xl p-3.5 flex flex-col items-center justify-center gap-2 transition cursor-pointer ${
                  selected
                    ? "border-[#1788A9] bg-teal-50/40 shadow-xs"
                    : "border-slate-100 bg-white hover:border-slate-200"
                }`}
              >
                <IconComp className="w-6 h-6 text-[#1788A9]" />
                <span className="text-xs font-bold text-slate-800">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Service Selection */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-3">
          Service Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {services.map((item) => {
            const IconComp = item.icon;
            const selected = formData.serviceType === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setFormData((prev: any) => ({ ...prev, serviceType: item.name }))}
                className={`relative border rounded-2xl p-3.5 flex items-center justify-center gap-2.5 transition cursor-pointer ${
                  selected
                    ? "border-[#1788A9] bg-teal-50/40 shadow-xs"
                    : "border-slate-100 bg-white hover:border-slate-200"
                }`}
              >
                <IconComp className="w-5 h-5 text-[#1788A9]" />
                <span className="text-xs font-bold text-slate-800">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
