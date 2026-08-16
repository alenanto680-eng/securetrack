"use client";

import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";

interface Step3Props {
  formData: {
    pickupDate: string;
    pickupTime: string;
    pickupAmPm: string;
    pickupAddress: string;
    deliveryAddress: string;
    sameAddress: boolean;
    agreePrivacy: boolean;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

export default function Step3ScheduleAddress({
  formData = {
    pickupDate: "",
    pickupTime: "09:00",
    pickupAmPm: "AM",
    pickupAddress: "",
    deliveryAddress: "",
    sameAddress: true,
    agreePrivacy: false,
  },
  setFormData = () => {},
}: Step3Props) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
          Step 3: Schedule & Address
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Select your preferred pickup date, time, and address details.
        </p>
      </div>

      <div className="space-y-5 max-w-2xl mx-auto">
        {/* Preferred Pickup Date & Time in 2 Box Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Box Field 1: Pickup Date */}
          <div className="border border-slate-200/80 rounded-2xl p-4.5 bg-white shadow-xs focus-within:ring-2 focus-within:ring-[#1788A9]/30 transition">
            <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
              Preferred Pickup Date
            </label>
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-[#1788A9] flex-shrink-0" />
              <input
                type="date"
                required
                value={formData.pickupDate}
                onChange={(e) => setFormData((prev: any) => ({ ...prev, pickupDate: e.target.value }))}
                className="w-full text-sm sm:text-base font-medium text-slate-800 focus:outline-none bg-transparent cursor-pointer"
              />
            </div>
          </div>

          {/* Box Field 2: Pickup Time with Hours, Minutes & AM/PM */}
          <div className="border border-slate-200/80 rounded-2xl p-4.5 bg-white shadow-xs focus-within:ring-2 focus-within:ring-[#1788A9]/30 transition">
            <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
              Preferred Pickup Time
            </label>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#1788A9] flex-shrink-0" />
              
              {/* Time Select Inputs: Hour : Minute AM/PM */}
              <div className="flex items-center gap-1.5 w-full justify-between">
                <div className="flex items-center gap-1">
                  <select
                    value={formData.pickupTime.split(":")[0] || "09"}
                    onChange={(e) => {
                      const mins = formData.pickupTime.split(":")[1] || "00";
                      setFormData((prev: any) => ({ ...prev, pickupTime: `${e.target.value}:${mins}` }));
                    }}
                    className="bg-slate-50 border border-slate-200 rounded-lg pl-2 pr-4 py-1 text-sm font-bold text-slate-800 focus:outline-none cursor-pointer"
                  >
                    {Array.from({ length: 12 }, (_, i) => {
                      const hour = String(i + 1).padStart(2, "0");
                      return (
                        <option key={hour} value={hour}>
                          {hour}
                        </option>
                      );
                    })}
                  </select>

                  <span className="text-slate-400 font-bold text-sm">:</span>

                  <select
                    value={formData.pickupTime.split(":")[1] || "00"}
                    onChange={(e) => {
                      const hrs = formData.pickupTime.split(":")[0] || "09";
                      setFormData((prev: any) => ({ ...prev, pickupTime: `${hrs}:${e.target.value}` }));
                    }}
                    className="bg-slate-50 border border-slate-200 rounded-lg pl-2 pr-4 py-1 text-sm font-bold text-slate-800 focus:outline-none cursor-pointer"
                  >
                    {["00", "15", "30", "45"].map((min) => (
                      <option key={min} value={min}>
                        {min}
                      </option>
                    ))}
                  </select>
                </div>

                {/* AM / PM Toggle Pills */}
                <div className="flex items-center border border-slate-200 rounded-xl p-0.5 bg-slate-50 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setFormData((prev: any) => ({ ...prev, pickupAmPm: "AM" }))}
                    className={`px-2 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      formData.pickupAmPm === "AM"
                        ? "bg-[#1788A9] text-white shadow-xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    AM
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData((prev: any) => ({ ...prev, pickupAmPm: "PM" }))}
                    className={`px-2 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      formData.pickupAmPm === "PM"
                        ? "bg-[#1788A9] text-white shadow-xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    PM
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Box Field 1: Pickup Address */}
        <div className="border border-slate-200/80 rounded-2xl p-4.5 bg-white shadow-xs focus-within:ring-2 focus-within:ring-[#1788A9]/30 transition">
          <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
            Pickup Address
          </label>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-5 h-5 text-[#1788A9] flex-shrink-0" />
            <input
              type="text"
              required
              value={formData.pickupAddress}
              onChange={(e) => {
                const val = e.target.value;
                setFormData((prev: any) => ({
                  ...prev,
                  pickupAddress: val,
                  deliveryAddress: prev.sameAddress ? val : prev.deliveryAddress,
                }));
              }}
              placeholder="Enter building, street & area for pickup"
              className="w-full text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Option Checkbox: Pickup and Delivery is same */}
        <div className="flex items-center gap-3 px-1 py-1">
          <input
            type="checkbox"
            id="sameAddress"
            checked={formData.sameAddress}
            onChange={(e) => {
              const isChecked = e.target.checked;
              setFormData((prev: any) => ({
                ...prev,
                sameAddress: isChecked,
                deliveryAddress: isChecked ? prev.pickupAddress : prev.deliveryAddress,
              }));
            }}
            className="w-4 h-4 rounded border-slate-300 text-[#1788A9] focus:ring-[#1788A9] cursor-pointer"
          />
          <label htmlFor="sameAddress" className="text-xs font-semibold text-slate-700 cursor-pointer">
            Pickup and delivery address is the same
          </label>
        </div>

        {/* Box Field 2: Delivery Address (Shown if sameAddress is false) */}
        {!formData.sameAddress && (
          <div className="border border-slate-200/80 rounded-2xl p-4 bg-white shadow-xs focus-within:ring-2 focus-within:ring-[#1788A9]/30 transition animate-fadeIn">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Delivery Address
            </label>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-[#1788A9] flex-shrink-0" />
              <input
                type="text"
                required={!formData.sameAddress}
                value={formData.deliveryAddress}
                onChange={(e) => setFormData((prev: any) => ({ ...prev, deliveryAddress: e.target.value }))}
                placeholder="Enter building, street & area for delivery"
                className="w-full text-sm text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
              />
            </div>
          </div>
        )}

        {/* Privacy Checkbox aligned with Same Address checkbox */}
        <div className="flex items-center gap-3 px-1 py-1">
          <input
            type="checkbox"
            id="privacy"
            checked={formData.agreePrivacy}
            onChange={(e) => setFormData((prev: any) => ({ ...prev, agreePrivacy: e.target.checked }))}
            className="w-4 h-4 rounded border-slate-300 text-[#1788A9] focus:ring-[#1788A9] cursor-pointer"
          />
          <label htmlFor="privacy" className="text-xs font-semibold text-slate-700 cursor-pointer">
            I agree to the{" "}
            <span className="text-[#1788A9]">privacy policy</span> and understand that my information will be kept secure.
          </label>
        </div>
      </div>
    </div>
  );
}
