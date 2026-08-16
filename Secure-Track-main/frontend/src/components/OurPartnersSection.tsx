"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Globe, Lightbulb, Award, ArrowRight } from "lucide-react";

export default function OurPartnersSection() {
  const partnerCards = [
    {
      id: "hp",
      content: (
        <div className="flex items-center justify-center gap-4">
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#0096D6] text-white font-black text-2xl sm:text-3xl italic flex items-center justify-center font-serif shadow-md flex-shrink-0">
            hp
          </div>
          <div className="flex flex-col text-left">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight font-['Outfit']">
              HP
            </span>
            <span className="text-xs sm:text-sm font-bold text-[#0096D6] uppercase tracking-wider mt-0.5">
              Authorized Service Partner
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "lenovo",
      content: (
        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#E2231A] text-white px-4 py-1.5 font-black text-xl sm:text-2xl tracking-wider uppercase font-['Outfit'] shadow-md">
            Lenovo
          </div>
          <div className="h-10 w-[2px] bg-slate-200" />
          <span className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wider">
            Authorized Partner
          </span>
        </div>
      ),
    },
    {
      id: "ibm",
      content: (
        <div className="flex items-center justify-center gap-4">
          <span className="text-3xl sm:text-4xl font-black text-[#052FAD] tracking-widest font-mono">
            IBM
          </span>
          <div className="h-10 w-[2px] bg-slate-200" />
          <span className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wider">
            Enterprise Partner
          </span>
        </div>
      ),
    },
    {
      id: "epson",
      content: (
        <div className="flex items-center justify-center gap-4">
          <span className="text-3xl sm:text-4xl font-black text-[#003399] tracking-wider font-['Outfit']">
            EPSON
          </span>
          <div className="h-10 w-[2px] bg-slate-200" />
          <span className="text-xs sm:text-sm font-bold text-[#003399] uppercase tracking-wider">
            Authorized Service
          </span>
        </div>
      ),
    },
    {
      id: "microsoft",
      content: (
        <div className="flex items-center justify-center gap-4">
          <div className="grid grid-cols-2 gap-1.5 w-9 h-9 flex-shrink-0">
            <div className="bg-[#F25022] w-4 h-4 rounded-xs" />
            <div className="bg-[#7FBA00] w-4 h-4 rounded-xs" />
            <div className="bg-[#00A4EF] w-4 h-4 rounded-xs" />
            <div className="bg-[#FFB900] w-4 h-4 rounded-xs" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight font-['Outfit']">
              Microsoft
            </span>
            <span className="text-xs sm:text-sm font-bold text-slate-600 uppercase tracking-wider mt-0.5">
              Silver Partner
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "aws",
      content: (
        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className="grid grid-cols-2 gap-1 w-5 h-5">
              <div className="bg-[#FF9900] w-2 h-2 rounded-xs" />
              <div className="bg-[#FF9900] w-2 h-2 rounded-xs" />
              <div className="bg-[#FF9900] w-2 h-2 rounded-xs" />
              <div className="bg-[#FF9900] w-2 h-2 rounded-xs" />
            </div>
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
              AWS
            </span>
          </div>
          <div className="h-10 w-[2px] bg-slate-200" />
          <span className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wider">
            Partner Network
          </span>
        </div>
      ),
    },
  ];

  return (
    <section className="w-full bg-white pt-8 sm:pt-12 -mt-4 sm:-mt-6 pb-20 text-slate-800 font-sans antialiased overflow-x-hidden">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-10 flex flex-col gap-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
            <span className="text-[#1788A9] text-[13px] font-black tracking-widest uppercase font-['Outfit']">
              TRUSTED BY INDUSTRY LEADERS
            </span>
            <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-['Outfit'] mb-3">
            Our <span className="text-[#1788A9]">Partners</span>
          </h2>
          <p className="text-slate-500 font-medium text-sm sm:text-[15px] leading-relaxed max-w-xl mx-auto">
            Collaborating with global enterprise brands and OEM leaders to provide top-tier hardware &amp; technical integration.
          </p>
        </div>

        {/* 3x2 Partner Logos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {partnerCards.map((partner) => (
            <div
              key={partner.id}
              className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 sm:p-7 flex items-center justify-center min-h-[125px] sm:min-h-[135px] hover:shadow-lg hover:bg-white hover:border-[#1788A9]/40 transition-all duration-300 cursor-pointer group"
            >
              {partner.content}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
