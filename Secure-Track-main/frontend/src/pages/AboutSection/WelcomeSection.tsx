"use client";

import React from "react";
import { Check } from "lucide-react";

export default function WelcomeSection() {
  return (
    <div className="max-w-[1240px] mx-auto px-6 md:px-12 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-2 items-center scroll-reveal">
        {/* Left Column: Custom Dynamic Image Grid */}
        <div className="lg:col-span-6 flex justify-center lg:justify-start">
          <div className="relative grid grid-cols-12 gap-3 w-full max-w-[560px] lg:-ml-4">
            {/* Top Left Portrait Image */}
            <div className="col-span-7 rounded-2xl overflow-hidden relative shadow-lg h-[200px] sm:h-[225px]">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional Specialist"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Top Right Experience Card */}
            <div className="col-span-5 bg-[#1788A9] rounded-2xl p-5 flex flex-col items-center justify-center text-center relative shadow-md h-[200px] sm:h-[225px] border border-[#13708c]">
              <h3 className="text-4xl sm:text-5xl font-black mb-1 font-['Outfit'] text-white tracking-tight">
                15+
              </h3>
              <p className="text-sm sm:text-base font-extrabold uppercase tracking-widest leading-tight font-['Outfit'] text-white">
                Years<br />Experience
              </p>
            </div>

            {/* Bottom Full Width Team Image */}
            <div className="col-span-12 rounded-2xl overflow-hidden shadow-lg h-[170px] sm:h-[190px] mt-1">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Team Meeting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Column: About Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left lg:pl-2">
          {/* Title / Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0A1128] leading-[1.15] tracking-tight mb-3 font-['Outfit']">
            Welcome to <span className="text-[#1788A9]">SECURE TRACK</span> Solutions
          </h1>

          {/* Indented Content Block */}
          <div className="w-full flex flex-col items-start mt-4">
            {/* Description Paragraphs */}
            <div className="text-slate-500 font-medium text-sm sm:text-[15px] leading-relaxed mb-5 max-w-xl space-y-2.5">
              <p>
                SECURE TRACK is an Authorized Service Provider for trusted brands like HP, LENOVO, IBM, and EPSON. Backed by 20+ certified engineers and consultants, we deliver comprehensive commercial, consumer, and enterprise IT solutions.
              </p>
              <p>
                Powered by a custom ERP system with online status tracking and helpdesk support, we service desktops, laptops, printers, servers, and networking gear—offering convenient pick-up & delivery services at nominal cost.
              </p>
            </div>

            {/* Info Section: Checklist */}
            <div className="flex flex-col sm:flex-row items-center gap-8 w-full mb-4">

              {/* Checklist */}
              <div className="flex flex-col gap-3.5 items-start">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#1788A9]/10 flex items-center justify-center text-[#1788A9] flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span className="text-slate-500 font-medium text-sm sm:text-[15px] tracking-wide">
                    Vendor Authorized (HP, Lenovo, IBM & Epson)
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#1788A9]/10 flex items-center justify-center text-[#1788A9] flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span className="text-slate-500 font-medium text-sm sm:text-[15px] tracking-wide">
                    Certified Professionals (20+ Engineers)
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#1788A9]/10 flex items-center justify-center text-[#1788A9] flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span className="text-slate-500 font-medium text-sm sm:text-[15px] tracking-wide">
                    Comprehensive Commercial & Enterprise IT
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#1788A9]/10 flex items-center justify-center text-[#1788A9] flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span className="text-slate-500 font-medium text-sm sm:text-[15px] tracking-wide">
                    Convenient Pick-Up & Delivery Services
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
