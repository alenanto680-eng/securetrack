"use client";

import React from "react";
import {
  ShieldCheck,
  Settings,
  Award,
  Wrench,
  Headphones,
  Printer,
  Droplet,
} from "lucide-react";

export default function ServicesSupportBanner() {
  const steps = [
    {
      number: "01",
      title: "Warranty & Post-Warranty Support",
      icon: ShieldCheck,
      bgColor: "bg-blue-600",
      textColor: "text-blue-400",
      lineColor: "bg-blue-500",
      shadowColor: "shadow-blue-500/50",
    },
    {
      number: "02",
      title: "Sales, Service & Installation",
      icon: Settings,
      bgColor: "bg-emerald-600",
      textColor: "text-emerald-400",
      lineColor: "bg-emerald-500",
      shadowColor: "shadow-emerald-500/50",
    },
    {
      number: "03",
      title: "Authorized Repairs with Genuine Parts",
      icon: Award,
      bgColor: "bg-purple-600",
      textColor: "text-purple-400",
      lineColor: "bg-purple-500",
      shadowColor: "shadow-purple-500/50",
    },
    {
      number: "04",
      title: "Maintenance, AMC & Technical Support",
      icon: Wrench,
      bgColor: "bg-orange-500",
      textColor: "text-orange-400",
      lineColor: "bg-orange-500",
      shadowColor: "shadow-orange-500/50",
    },
    {
      number: "05",
      title: "On-Site & Remote Assistance Available",
      icon: Headphones,
      bgColor: "bg-blue-600",
      textColor: "text-blue-400",
      lineColor: "bg-blue-500",
      shadowColor: "shadow-blue-500/50",
    },
    {
      number: "06",
      title: "Professional Epson Printer Setup & Calibration",
      icon: Printer,
      bgColor: "bg-emerald-600",
      textColor: "text-emerald-400",
      lineColor: "bg-emerald-500",
      shadowColor: "shadow-emerald-500/50",
    },
    {
      number: "07",
      title: "Epson Printer Cartridges & Ink Tank Support",
      icon: Droplet,
      bgColor: "bg-purple-600",
      textColor: "text-purple-400",
      lineColor: "bg-purple-500",
      shadowColor: "shadow-purple-500/50",
    },
  ];

  // Duplicate steps to guarantee a seamless 100% infinite marquee loop
  const marqueeSteps = [...steps, ...steps];

  return (
    <section className="pt-1 sm:pt-2 pb-20 sm:pb-24 lg:pb-28 bg-white text-slate-800">
      {/* Matched max-width with Our Partners section (max-w-[1220px]) */}
      <div className="max-w-[1220px] w-full mx-auto px-4 sm:px-6 md:px-10">
        {/* Light Matching Background Container */}
        <div className="relative rounded-2xl bg-gradient-to-r from-blue-50/80 via-slate-50 to-teal-50/70 p-6 sm:p-8 text-slate-800 shadow-sm overflow-hidden border border-slate-200/80 min-h-[235px] flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-4 items-center w-full relative z-10">
            {/* Left Header Column */}
            <div className="lg:col-span-4 pr-0 lg:pr-4 pb-4 lg:pb-0 flex flex-col justify-center items-center text-center my-auto">
              <h2 className="text-2xl sm:text-3xl lg:text-[30px] font-black leading-tight tracking-tight font-['Outfit'] mb-2.5 text-center text-slate-900">
                Our Services<br />
                <span className="text-[#1788A9]">& Support</span>
              </h2>
              <p className="text-slate-600 font-medium text-xs sm:text-sm leading-relaxed max-w-xs text-center">
                Reliable support and professional solutions to keep your devices running at their best.
              </p>
            </div>

            {/* Right Infinite Marquee Column */}
            <div className="lg:col-span-8 overflow-hidden relative w-full py-2 my-auto">
              {/* Left & Right Entrance/Exit Fade Gradient Masks */}
              <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-slate-50 via-slate-50/70 to-transparent z-20 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-teal-50/80 via-teal-50/50 to-transparent z-20 pointer-events-none" />

              {/* Continuous Infinite Marquee Track */}
              <div className="flex items-center animate-infinite-marquee w-max hover:[animation-play-state:paused] relative">
                {marqueeSteps.map((step, idx) => {
                  const IconComponent = step.icon;
                  return (
                    <React.Fragment key={`${step.number}-${idx}`}>
                      {/* Step Item */}
                      <div className="flex flex-col items-center text-center group w-[120px] sm:w-[135px] flex-shrink-0 px-1.5">
                        {/* Circle Icon Badge */}
                        <div
                          className={`w-13 h-13 sm:w-14 sm:h-14 rounded-full ${step.bgColor} ${step.shadowColor} shadow-md flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-105 border border-white relative z-10`}
                        >
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>

                        {/* Step Number */}
                        <span className={`text-xs font-extrabold ${step.textColor} font-['Outfit'] mb-1`}>
                          {step.number}
                        </span>

                        {/* Title Description */}
                        <p className="text-[11px] sm:text-xs font-bold text-slate-700 leading-snug">
                          {step.title}
                        </p>
                      </div>

                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-infinite-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
