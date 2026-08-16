"use client";

import React from "react";
import { User, Phone, Mail } from "lucide-react";

interface Step1Props {
  formData: {
    name: string;
    mobile: string;
    email: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  handleNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleMobileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Step1ContactInfo({
  formData = { name: "", mobile: "", email: "" },
  setFormData = () => {},
  handleNameChange = () => {},
  handleMobileChange = () => {},
}: Step1Props) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
          Step 1: Personal Contact Information
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Please provide your contact details so we can update you on the service progress.
        </p>
      </div>

      <div className="space-y-5 max-w-2xl mx-auto">
        {/* Name */}
        <div className="border border-slate-200/80 rounded-2xl p-4.5 bg-white shadow-xs focus-within:ring-2 focus-within:ring-[#1788A9]/30 transition">
          <div className="flex items-center gap-2 text-slate-700 font-semibold text-xs sm:text-sm mb-2">
            <User className="w-5 h-5 text-[#1788A9]" />
            <span>Full Name</span>
          </div>
          <input
            type="text"
            required
            value={formData.name}
            onChange={handleNameChange}
            placeholder="Enter your full name"
            className="w-full text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
          />
        </div>

        {/* Mobile No */}
        <div className="border border-slate-200/80 rounded-2xl p-4.5 bg-white shadow-xs focus-within:ring-2 focus-within:ring-[#1788A9]/30 transition">
          <div className="flex items-center gap-2 text-slate-700 font-semibold text-xs sm:text-sm mb-2">
            <Phone className="w-5 h-5 text-[#1788A9]" />
            <span>Mobile Number</span>
          </div>
          <input
            type="tel"
            required
            value={formData.mobile}
            onChange={handleMobileChange}
            placeholder="Enter mobile number (8+ digits)"
            className="w-full text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
          />
        </div>

        {/* Email */}
        <div className="border border-slate-200/80 rounded-2xl p-4.5 bg-white shadow-xs focus-within:ring-2 focus-within:ring-[#1788A9]/30 transition">
          <div className="flex items-center gap-2 text-slate-700 font-semibold text-xs sm:text-sm mb-2">
            <Mail className="w-5 h-5 text-[#1788A9]" />
            <span>Email Address</span>
          </div>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData((prev: any) => ({ ...prev, email: e.target.value }))}
            placeholder="Enter email address"
            className="w-full text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
          />
        </div>
      </div>
    </div>
  );
}
