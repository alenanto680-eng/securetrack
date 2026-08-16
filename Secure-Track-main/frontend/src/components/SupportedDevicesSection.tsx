"use client";

import React from "react";
import { Monitor, Printer, ShieldCheck } from "lucide-react";

export default function SupportedDevicesSection() {
  const steps = [
    {
      number: "01",
      title: "Laptops & Desktops",
      description: "HP, Lenovo, IBM & More",
      badgeBg: "#0052FF",
      badgeFold: "#0038B8",
      borderColor: "border-[#D8E6FF]",
      hoverBorderColor: "hover:border-[#0052FF]",
      circleBg: "bg-[#EEF4FF]",
      iconColor: "text-[#0052FF]",
      titleColor: "text-[#0052FF]",
      lineColor: "bg-[#0052FF]",
      iconType: "laptop",
    },
    {
      number: "02",
      title: "Printers",
      description: "Inkjet, LaserJet, DeskJet & Others",
      badgeBg: "#00875A",
      badgeFold: "#005C3D",
      borderColor: "border-[#D2F4E8]",
      hoverBorderColor: "hover:border-[#00875A]",
      circleBg: "bg-[#E6F8F2]",
      iconColor: "text-[#00875A]",
      titleColor: "text-[#00875A]",
      lineColor: "bg-[#00875A]",
      iconType: "printer",
    },
    {
      number: "03",
      title: "Secure Track",
      description: "Trusted Service & Solutions",
      badgeBg: "#6B21A8",
      badgeFold: "#4C1D95",
      borderColor: "border-[#E9D5FF]",
      hoverBorderColor: "hover:border-[#6B21A8]",
      circleBg: "bg-[#F3E8FF]",
      iconColor: "text-[#6B21A8]",
      titleColor: "text-[#6B21A8]",
      lineColor: "bg-[#6B21A8]",
      iconType: "shield",
    },
    {
      number: "04",
      title: "Epson",
      description: "High-Quality Printing Solutions",
      badgeBg: "#EA580C",
      badgeFold: "#C2410C",
      borderColor: "border-[#FFEDD5]",
      hoverBorderColor: "hover:border-[#EA580C]",
      circleBg: "bg-[#FFF7ED]",
      iconColor: "text-[#EA580C]",
      titleColor: "text-[#EA580C]",
      lineColor: "bg-[#EA580C]",
      iconType: "epson",
    },
  ];

  return (
    <section className="pt-16 sm:pt-20 pb-2 sm:pb-3 bg-white text-slate-800 relative overflow-hidden">
      {/* Matched max-width with Our Partners section (max-w-[1220px]) */}
      <div className="max-w-[1220px] w-full mx-auto px-4 sm:px-6 md:px-10">
        {/* Title Header */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
            <span className="text-[#1788A9] text-[13px] font-black tracking-widest uppercase font-['Outfit']">
              OUR SUPPORT
            </span>
            <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight font-['Outfit']">
            We Support All Types of <span className="text-[#1788A9]">PCs & Printers</span>
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight font-['Outfit'] mt-1 mb-3">
            <span className="text-[#1788A9]">Under Warranty</span> & Post-Warranty
          </h3>
          <p className="text-slate-500 font-medium text-sm sm:text-[15px] leading-relaxed max-w-xl mx-auto">
            Authorized repair, maintenance, and replacement services for all major workstation and printer models.
          </p>
        </div>

        {/* 4 Cards Grid - Reduced Width Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`relative bg-white rounded-2xl p-4 sm:p-5 border ${step.borderColor} ${step.hoverBorderColor} shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col justify-center min-h-[130px] group overflow-visible`}
            >
              <div className="flex items-center gap-3">
                {/* Left Circle Icon */}
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${step.circleBg} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-inner`}
                >
                  {step.iconType === "laptop" && (
                    <Monitor className={`w-6 h-6 ${step.iconColor}`} />
                  )}
                  {step.iconType === "printer" && (
                    <Printer className={`w-6 h-6 ${step.iconColor}`} />
                  )}
                  {step.iconType === "shield" && (
                    <ShieldCheck className={`w-6 h-6 ${step.iconColor}`} />
                  )}
                  {step.iconType === "epson" && (
                    <span className={`font-black tracking-tighter text-[11px] font-['Outfit'] ${step.iconColor}`}>
                      EPSON
                    </span>
                  )}
                </div>

                {/* Right Content */}
                <div className="flex flex-col">
                  <h3 className={`font-extrabold text-xs sm:text-sm ${step.titleColor} font-['Outfit'] mb-0.5`}>
                    {step.title}
                  </h3>
                  <div className={`w-4 h-0.5 ${step.lineColor} rounded-full mb-1`} />
                  <p className="text-slate-600 text-[10px] sm:text-[11px] font-medium leading-snug">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
