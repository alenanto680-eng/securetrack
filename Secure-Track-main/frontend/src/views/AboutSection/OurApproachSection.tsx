"use client";

import React from "react";
import { Server, Monitor, Code, Target, Leaf, Settings, ShieldCheck } from "lucide-react";

export default function OurApproachSection() {
  return (
    <div className="w-full mt-32 sm:mt-44 mb-12 flex flex-col items-center max-w-[1200px] mx-auto px-4 relative">
      {/* Main Section Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-[44px] font-black text-[#0A1128] tracking-tight text-center mb-3 font-['Outfit'] leading-tight">
        Our Approach: <span className="text-[#1788A9]">Smart &amp; Tailored Solutions</span>
      </h2>

      {/* Subtitle */}
      <p className="text-gray-500 text-sm sm:text-base leading-relaxed text-center max-w-2xl mb-14 font-normal">
        We assess, deploy, and manage solutions that reduce costs, conserve resources, and simplify your business operations.
      </p>

      {/* 3 Main Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-8">
        {/* CARD 1: ENTERPRISE SOLUTIONS (Stronger Rose Tint) */}
        <div className="bg-[#ffe4e6] rounded-2xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-rose-200 relative transition-all duration-300 hover:shadow-md">
          {/* Card Body Content */}
          <div className="pt-8 pb-8 px-6 text-center flex-grow flex flex-col items-center justify-between relative">
            {/* Circular Icon Container with Orbit Ring */}
            <div className="relative mb-6 flex justify-center items-center">
              <div className="w-24 h-24 rounded-full border border-rose-300 bg-white flex items-center justify-center relative shadow-sm">
                <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center shadow-inner">
                  <Server className="w-8 h-8 text-[#e11d48]" />
                </div>
                {/* Orbit Dot */}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#e11d48]" />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-base font-extrabold text-[#9f1239] tracking-wider uppercase mb-3 font-['Outfit']">
              ENTERPRISE SOLUTIONS
            </h3>

            {/* Description */}
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed max-w-xs font-semibold">
              Reliable server, storage &amp; networking solutions for performance, availability &amp; business continuity.
            </p>
          </div>
        </div>

        {/* CARD 2: PERSONAL COMPUTING (Stronger Sky Tint) */}
        <div className="bg-[#e0f2fe] rounded-2xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-sky-200 relative transition-all duration-300 hover:shadow-md">
          {/* Card Body Content */}
          <div className="pt-8 pb-8 px-6 text-center flex-grow flex flex-col items-center justify-between relative">
            {/* Circular Icon Container with Orbit Ring */}
            <div className="relative mb-6 flex justify-center items-center">
              <div className="w-24 h-24 rounded-full border border-sky-300 bg-white flex items-center justify-center relative shadow-sm">
                <div className="w-16 h-16 rounded-full bg-sky-50 flex items-center justify-center shadow-inner">
                  <Monitor className="w-8 h-8 text-[#0284c7]" />
                </div>
                {/* Orbit Dot */}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#0284c7]" />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-base font-extrabold text-[#0369a1] tracking-wider uppercase mb-3 font-['Outfit']">
              PERSONAL COMPUTING
            </h3>

            {/* Description */}
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed max-w-xs font-semibold">
              Wide range of PCs, laptops, printers &amp; accessories from trusted brands, tailored to your needs.
            </p>
          </div>
        </div>

        {/* CARD 3: SOFTWARE SOLUTIONS (Stronger Emerald Tint) */}
        <div className="bg-[#d1fae5] rounded-2xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-emerald-200 relative transition-all duration-300 hover:shadow-md">
          {/* Card Body Content */}
          <div className="pt-8 pb-8 px-6 text-center flex-grow flex flex-col items-center justify-between relative">
            {/* Circular Icon Container with Orbit Ring */}
            <div className="relative mb-6 flex justify-center items-center">
              <div className="w-24 h-24 rounded-full border border-emerald-300 bg-white flex items-center justify-center relative shadow-sm">
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center shadow-inner">
                  <Code className="w-8 h-8 text-[#059669]" />
                </div>
                {/* Orbit Dot */}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#059669]" />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-base font-extrabold text-[#065f46] tracking-wider uppercase mb-3 font-['Outfit']">
              SOFTWARE SOLUTIONS
            </h3>

            {/* Description */}
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed max-w-xs font-semibold">
              Custom software solutions and IT setups designed after deep analysis of your business needs.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Features Pill Bar */}
      <div className="w-full bg-white rounded-3xl sm:rounded-full py-6 px-6 sm:px-10 border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
          {/* Feature 1 - Indigo */}
          <div className="flex items-center gap-4 pt-3 sm:pt-0 lg:px-4">
            <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 shadow-xs">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 font-['Outfit']">Cost Effective</h4>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">Reduce costs</p>
            </div>
          </div>

          {/* Feature 2 - Emerald */}
          <div className="flex items-center gap-4 pt-4 sm:pt-0 lg:px-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 shadow-xs">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 font-['Outfit']">Resource Saving</h4>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">Conserve more</p>
            </div>
          </div>

          {/* Feature 3 - Sky Blue */}
          <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
            <div className="w-12 h-12 rounded-full bg-sky-50 border border-sky-100 text-[#1788A9] flex items-center justify-center flex-shrink-0 shadow-xs">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 font-['Outfit']">Process Simplified</h4>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">Work smarter</p>
            </div>
          </div>

          {/* Feature 4 - Amber / Gold */}
          <div className="flex items-center gap-4 pt-4 lg:pt-0 lg:px-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 shadow-xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 font-['Outfit']">Sustainable Growth</h4>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">Build for the future</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
