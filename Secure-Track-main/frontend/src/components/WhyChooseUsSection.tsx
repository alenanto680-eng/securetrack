"use client";

import React, { useState } from "react";
import {
  Wrench,
  Zap,
  UserCheck,
  Headphones,
  Star,
  ShieldCheck,
} from "lucide-react";

export default function WhyChooseUsSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const paths = [
    {
      id: 1,
      original: "M 400 108 Q 480 108, 541 184",
      hover: "M 400 104 Q 480 104, 541 184",
      color: "#8b5cf6",
      cx: 541,
      cy: 184,
    },
    {
      id: 2,
      original: "M 810 108 Q 730 108, 669 184",
      hover: "M 810 104 Q 730 104, 669 184",
      color: "#3b82f6",
      cx: 669,
      cy: 184,
    },
    {
      id: 3,
      original: "M 400 260 L 501 260",
      hover: "M 400 256 L 501 260",
      color: "#0084FF",
      cx: 501,
      cy: 260,
    },
    {
      id: 4,
      original: "M 810 260 L 709 260",
      hover: "M 810 256 L 709 260",
      color: "#10b981",
      cx: 709,
      cy: 260,
    },
    {
      id: 5,
      original: "M 400 412 Q 480 412, 541 336",
      hover: "M 400 408 Q 480 408, 541 336",
      color: "#a855f7",
      cx: 541,
      cy: 336,
    },
    {
      id: 6,
      original: "M 810 412 Q 730 412, 669 336",
      hover: "M 810 408 Q 730 408, 669 336",
      color: "#f97316",
      cx: 669,
      cy: 336,
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24 text-slate-800 antialiased overflow-x-hidden relative">
      <div className="max-w-[1300px] w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-2 sm:mb-3">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
            <span className="text-[#1788A9] text-[13px] font-black tracking-widest uppercase font-['Outfit']">
              Why Choose Us
            </span>
            <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-[#0f172a] tracking-tight font-['Outfit'] mb-3">
            Why Choose <span className="text-[#1788A9]">SecureTrack</span>
          </h2>
          <p className="text-slate-500 font-medium text-sm sm:text-[15px] leading-relaxed max-w-xl mx-auto">
            Discover why industry leaders count on our technical expertise, rapid response times, and commitment to excellence.
          </p>
        </div>

        {/* Desktop Interactive Layout */}
        <div className="hidden lg:block relative w-[1210px] h-[520px] mx-auto -mt-4">
          {/* SVG Dotted Connection Lines Canvas */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            viewBox="0 0 1210 520"
            fill="none"
          >
            {paths.map((p) => (
              <g key={p.id} className="transition-all duration-300">
                <path
                  d={hoveredCard === p.id ? p.hover : p.original}
                  stroke={p.color}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
                <circle cx={p.cx} cy={p.cy} r="4" fill={p.color} />
              </g>
            ))}
          </svg>

          {/* Left Column Cards */}
          <div className="absolute left-0 top-0 bottom-0 w-[380px] flex flex-col justify-between py-1">
            {/* Card 1: Expert Repairs */}
            <div
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative w-full h-[108px] bg-purple-50/60 border border-purple-100/80 rounded-3xl flex items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:border-purple-200 hover:bg-purple-50 hover:shadow-[0_10px_30px_rgba(139,92,246,0.08)] transition-all duration-300 hover:-translate-y-1 mt-[48px] translate-x-[30px] cursor-pointer"
            >
              <div className="w-13 h-13 rounded-full border border-purple-200 bg-white flex items-center justify-center flex-shrink-0 text-purple-600 group-hover:scale-105 transition-transform p-3.5 shadow-xs">
                <Wrench className="w-5.5 h-5.5" />
              </div>
              <div className="flex-1 pl-4 text-left">
                <h4 className="text-purple-700 text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Expert Repairs & Services
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Reliable, high-quality solutions for all printer and laptop issues with precision & efficiency.
                </p>
              </div>
              <div className="absolute right-[-14px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#8b5cf6] to-[#a78bfa] text-white text-[11px] font-black flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                01
              </div>
            </div>

            {/* Card 3: Customer-Centric */}
            <div
              onMouseEnter={() => setHoveredCard(3)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative w-full h-[108px] bg-sky-50/60 border border-sky-100/80 rounded-3xl flex items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:border-sky-200 hover:bg-sky-50 hover:shadow-[0_10px_30px_rgba(0,132,255,0.08)] transition-all duration-300 hover:-translate-y-1 translate-x-[30px] cursor-pointer"
            >
              <div className="w-13 h-13 rounded-full border border-sky-200 bg-white flex items-center justify-center flex-shrink-0 text-[#0084FF] group-hover:scale-105 transition-transform p-3.5 shadow-xs">
                <UserCheck className="w-5.5 h-5.5" />
              </div>
              <div className="flex-1 pl-4 text-left">
                <h4 className="text-[#0084FF] text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Customer-Centric
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Prioritizing your satisfaction with personalized care and attention to detail.
                </p>
              </div>
              <div className="absolute right-[-14px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#0084FF] to-[#38bdf8] text-white text-[11px] font-black flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                03
              </div>
            </div>

            {/* Card 5: On-Site & Remote Care */}
            <div
              onMouseEnter={() => setHoveredCard(5)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative w-full h-[108px] bg-emerald-50/60 border border-emerald-100/80 rounded-3xl flex items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:border-emerald-200 hover:bg-emerald-50 hover:shadow-[0_10px_30px_rgba(16,185,129,0.08)] transition-all duration-300 hover:-translate-y-1 mb-[48px] translate-x-[30px] cursor-pointer"
            >
              <div className="w-13 h-13 rounded-full border border-emerald-200 bg-white flex items-center justify-center flex-shrink-0 text-emerald-600 group-hover:scale-105 transition-transform p-3.5 shadow-xs">
                <Star className="w-5.5 h-5.5" />
              </div>
              <div className="flex-1 pl-4 text-left">
                <h4 className="text-emerald-700 text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  On-Site & Remote Care
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Comprehensive SLAs ensuring continuous technological operations for your business.
                </p>
              </div>
              <div className="absolute right-[-14px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#d8b4fe] text-white text-[11px] font-black flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                05
              </div>
            </div>
          </div>

          {/* Center Hexagon & Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] flex items-center justify-center pointer-events-none">
            <svg
              className="absolute inset-0 w-full h-full overflow-visible"
              viewBox="0 0 300 300"
            >
              <polygon
                points="150,8 273,79 273,221 150,292 27,221 27,79"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <polygon
                points="150,18 264.3,84 264.3,216 150,282 35.7,216 35.7,84"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <line
                x1="158.7"
                y1="53"
                x2="229.6"
                y2="94"
                stroke="#3b82f6"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <line
                x1="238.3"
                y1="109"
                x2="238.3"
                y2="191"
                stroke="#10b981"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <line
                x1="229.6"
                y1="206"
                x2="158.7"
                y2="247"
                stroke="#f97316"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <line
                x1="141.3"
                y1="247"
                x2="70.4"
                y2="206"
                stroke="#a855f7"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <line
                x1="61.7"
                y1="191"
                x2="61.7"
                y2="109"
                stroke="#0084FF"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <line
                x1="70.4"
                y1="94"
                x2="141.3"
                y2="53"
                stroke="#8b5cf6"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Center Circular Logo Badge */}
            <div className="pointer-events-auto w-[144px] h-[144px] rounded-full bg-white shadow-[0_15px_50px_rgba(0,0,0,0.06)] flex items-center justify-center border border-slate-100/50 z-10 hover:scale-105 transition-transform duration-300">
              <img
                src="/images/logo/logo.png"
                alt="SecureTrack Logo"
                className="w-16 h-16 object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = "none";
                }}
              />
            </div>
          </div>

          {/* Right Column Cards */}
          <div className="absolute right-0 top-0 bottom-0 w-[380px] flex flex-col justify-between py-1">
            {/* Card 2: Fast & Flexible */}
            <div
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative w-full h-[108px] bg-indigo-50/60 border border-indigo-100/80 rounded-3xl flex flex-row-reverse items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:border-indigo-200 hover:bg-indigo-50 hover:shadow-[0_10px_30px_rgba(99,102,241,0.08)] transition-all duration-300 hover:-translate-y-1 mt-[48px] -translate-x-[30px] cursor-pointer"
            >
              <div className="w-13 h-13 rounded-full border border-indigo-200 bg-white flex items-center justify-center flex-shrink-0 text-indigo-600 group-hover:scale-105 transition-transform p-3.5 shadow-xs">
                <Zap className="w-5.5 h-5.5" />
              </div>
              <div className="flex-1 pr-4 text-left pl-2">
                <h4 className="text-indigo-700 text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Fast & Flexible
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Quick response times and adaptable services tailored to meet your repair needs efficiently.
                </p>
              </div>
              <div className="absolute left-[-14px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#3b82f6] to-[#60a5fa] text-white text-[11px] font-black flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                02
              </div>
            </div>

            {/* Card 4: Trusted Technical Support */}
            <div
              onMouseEnter={() => setHoveredCard(4)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative w-full h-[108px] bg-teal-50/60 border border-teal-100/80 rounded-3xl flex flex-row-reverse items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:border-teal-200 hover:bg-teal-50 hover:shadow-[0_10px_30px_rgba(20,184,166,0.08)] transition-all duration-300 hover:-translate-y-1 -translate-x-[30px] cursor-pointer"
            >
              <div className="w-13 h-13 rounded-full border border-teal-200 bg-white flex items-center justify-center flex-shrink-0 text-teal-600 group-hover:scale-105 transition-transform p-3.5 shadow-xs">
                <Headphones className="w-5.5 h-5.5" />
              </div>
              <div className="flex-1 pr-4 text-left pl-2">
                <h4 className="text-teal-700 text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Trusted Technical Support
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Expert guidance whenever you need it, ensuring hassle-free device maintenance.
                </p>
              </div>
              <div className="absolute left-[-14px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#10b981] to-[#34d399] text-white text-[11px] font-black flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                04
              </div>
            </div>

            {/* Card 6: Enterprise Security */}
            <div
              onMouseEnter={() => setHoveredCard(6)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative w-full h-[108px] bg-amber-50/60 border border-amber-100/80 rounded-3xl flex flex-row-reverse items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:border-amber-200 hover:bg-amber-50 hover:shadow-[0_10px_30px_rgba(245,158,11,0.08)] transition-all duration-300 hover:-translate-y-1 mb-[48px] -translate-x-[30px] cursor-pointer"
            >
              <div className="w-13 h-13 rounded-full border border-amber-200 bg-white flex items-center justify-center flex-shrink-0 text-amber-600 group-hover:scale-105 transition-transform p-3.5 shadow-xs">
                <ShieldCheck className="w-5.5 h-5.5" />
              </div>
              <div className="flex-1 pr-4 text-left pl-2">
                <h4 className="text-amber-700 text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Enterprise Security
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Advanced IT solutions engineered to enhance business efficiency & security.
                </p>
              </div>
              <div className="absolute left-[-14px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#f97316] to-[#fb923c] text-white text-[11px] font-black flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                06
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Stacked Layout */}
        <div className="lg:hidden flex flex-col items-center gap-8 max-w-[500px] mx-auto mt-4">
          <div className="relative w-[180px] h-[180px] flex items-center justify-center">
            <svg
              className="absolute inset-0 w-full h-full overflow-visible"
              viewBox="0 0 300 300"
            >
              <polygon
                points="150,8 273,79 273,221 150,292 27,221 27,79"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <polygon
                points="150,18 264.3,84 264.3,216 150,282 35.7,216 35.7,84"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <line x1="158.7" y1="53" x2="229.6" y2="94" stroke="#3b82f6" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="238.3" y1="109" x2="238.3" y2="191" stroke="#10b981" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="229.6" y1="206" x2="158.7" y2="247" stroke="#f97316" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="141.3" y1="247" x2="70.4" y2="206" stroke="#a855f7" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="61.7" y1="191" x2="61.7" y2="109" stroke="#0084FF" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="70.4" y1="94" x2="141.3" y2="53" stroke="#8b5cf6" strokeWidth="5.5" strokeLinecap="round" />
            </svg>
            <div className="w-[86px] h-[86px] rounded-full bg-white shadow-lg flex items-center justify-center border border-slate-100 z-10">
              <img
                src="/images/logo/logo.png"
                alt="SecureTrack Logo"
                className="w-9 h-9 object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = "none";
                }}
              />
            </div>
          </div>

          <div className="w-full flex flex-col gap-5">
            {/* Mobile Card 01 */}
            <div className="group relative w-full h-[108px] bg-purple-50/60 border border-purple-100/80 rounded-3xl flex items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:bg-purple-50">
              <div className="w-12 h-12 rounded-full border border-purple-200 bg-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform text-purple-600 shadow-xs">
                <Wrench className="w-5 h-5" />
              </div>
              <div className="flex-1 pl-4 text-left">
                <h4 className="text-purple-700 text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Expert Repairs & Services
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Reliable, high-quality solutions for printer and laptop issues with precision & care.
                </p>
              </div>
              <div className="absolute right-[-10px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#8b5cf6] to-[#a78bfa] text-white text-[11px] font-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                01
              </div>
            </div>

            {/* Mobile Card 02 */}
            <div className="group relative w-full h-[108px] bg-indigo-50/60 border border-indigo-100/80 rounded-3xl flex items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:bg-indigo-50">
              <div className="w-12 h-12 rounded-full border border-indigo-200 bg-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform text-indigo-600 shadow-xs">
                <Zap className="w-5 h-5" />
              </div>
              <div className="flex-1 pl-4 text-left">
                <h4 className="text-indigo-700 text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Fast & Flexible
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Quick response times and adaptable services tailored to meet your repair needs.
                </p>
              </div>
              <div className="absolute right-[-10px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#3b82f6] to-[#60a5fa] text-white text-[11px] font-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                02
              </div>
            </div>

            {/* Mobile Card 03 */}
            <div className="group relative w-full h-[108px] bg-sky-50/60 border border-sky-100/80 rounded-3xl flex items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:bg-sky-50">
              <div className="w-12 h-12 rounded-full border border-sky-200 bg-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform text-[#0084FF] shadow-xs">
                <UserCheck className="w-5 h-5" />
              </div>
              <div className="flex-1 pl-4 text-left">
                <h4 className="text-[#0084FF] text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Customer-Centric
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Prioritizing your satisfaction with personalized care and attention to detail.
                </p>
              </div>
              <div className="absolute right-[-10px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#0084FF] to-[#38bdf8] text-white text-[11px] font-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                03
              </div>
            </div>

            {/* Mobile Card 04 */}
            <div className="group relative w-full h-[108px] bg-teal-50/60 border border-teal-100/80 rounded-3xl flex items-center px-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-teal-50">
              <div className="w-12 h-12 rounded-full border border-teal-200 bg-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform text-teal-600 shadow-xs">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="flex-1 pl-4 text-left">
                <h4 className="text-teal-700 text-xs font-black tracking-wider uppercase mb-1 font-['Outfit']">
                  Trusted Technical Support
                </h4>
                <p className="text-slate-700 font-medium text-[12px] leading-relaxed">
                  Expert guidance whenever you need it, ensuring hassle-free device maintenance.
                </p>
              </div>
              <div className="absolute right-[-10px] w-7 h-7 rounded-full bg-gradient-to-tr from-[#10b981] to-[#34d399] text-white text-[11px] font-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                04
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
