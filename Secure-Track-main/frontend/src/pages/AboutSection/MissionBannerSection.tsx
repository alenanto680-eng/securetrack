"use client";

import React from "react";
import { ShieldCheck, Users, Trophy, Wrench } from "lucide-react";

export default function MissionBannerSection() {
  return (
    <div className="w-full mt-24 sm:mt-36 relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Main Dark Teal Banner */}
      <div className="relative w-full bg-[#0b2b38] py-16 sm:py-20 md:py-24 px-6 overflow-hidden rounded-3xl shadow-xl">
        {/* Background Dark Overlay & Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1600&auto=format&fit=crop")',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071e27]/90 via-[#0b2b38]/80 to-[#071e27]/90" />

        {/* Banner Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-['Outfit'] mb-4">
            Mission <span className="text-[#1788A9]">Statement</span>
          </h2>
          <p className="text-slate-200 text-xs sm:text-sm md:text-base max-w-3xl mx-auto leading-relaxed font-sans opacity-95">
            At Secure Track, our mission is to empower organizations by identifying and eliminating barriers that hinder their growth and success. We partner with businesses to develop reliable, scalable, and efficient IT solutions that enhance productivity, streamline operations, and drive long-term success. Through cutting-edge technology, expert support, and a customer-centric approach, we ensure that our clients achieve their goals with confidence and efficiency.
          </p>
        </div>
      </div>

      {/* Overlapping Teal Counter Pill Bar */}
      <div className="max-w-[1050px] mx-auto px-4 relative -mt-10 sm:-mt-12 z-20">
        <div className="bg-[#1788A9] text-white rounded-3xl sm:rounded-full py-6 sm:py-7 px-6 sm:px-12 shadow-2xl border-4 border-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4 text-center items-center divide-y md:divide-y-0 md:divide-x divide-white/20">
            {/* Stat 1: Devices Serviced */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 p-2">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-[#1788A9] flex items-center justify-center flex-shrink-0 shadow-md">
                <Wrench className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] leading-none">
                  78+
                </h3>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white/90 mt-1">
                  Devices Serviced
                </p>
              </div>
            </div>

            {/* Stat 2: Customer Satisfaction */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 p-2 pt-4 md:pt-2">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-[#1788A9] flex items-center justify-center flex-shrink-0 shadow-md">
                <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] leading-none">
                  98%
                </h3>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white/90 mt-1">
                  Customer Satisfaction
                </p>
              </div>
            </div>

            {/* Stat 3: Happy Clients */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 p-2 pt-4 md:pt-2">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-[#1788A9] flex items-center justify-center flex-shrink-0 shadow-md">
                <Users className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] leading-none">
                  950+
                </h3>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white/90 mt-1">
                  Happy Clients
                </p>
              </div>
            </div>

            {/* Stat 4: Years of Expertise */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 p-2 pt-4 md:pt-2">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-[#1788A9] flex items-center justify-center flex-shrink-0 shadow-md">
                <Trophy className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] leading-none">
                  15+
                </h3>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white/90 mt-1">
                  Years of Expertise
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
