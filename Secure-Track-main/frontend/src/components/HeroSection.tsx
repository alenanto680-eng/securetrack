"use client";

import Link from "next/link";
import {
  Flame,
  Check,
  ArrowRight,
} from "lucide-react";
import Navbar from "./Navbar";

export default function HeroSection() {
  return (
    <div className="relative w-screen h-screen flex flex-col justify-between overflow-hidden bg-[#070a0d] text-white font-sans">
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="/images/hero/image.png"
          alt="TechMedic Background"
          className="w-full h-full object-cover object-bottom brightness-80"
          onError={(e) => {
            (e.currentTarget as HTMLElement).style.display = "none";
          }}
        />
        {/* Subtle Darkening Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/70 z-10 pointer-events-none" />
      </div>

      {/* Modular Header Navigation (Fixed Sticky) */}
      <Navbar />

      {/* Foreground Content Layer */}
      <div className="relative z-10 flex flex-col h-full justify-between pt-28 pb-5">
        {/* Hero Center Section */}
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto px-6 mt-10">
          {/* Badge Box */}
          <div className="inline-flex items-center gap-2 border border-white/35 bg-white/12 backdrop-blur-md px-5 py-1.5 rounded-full text-xs font-semibold text-white mb-5 shadow-sm">
            <Flame className="w-4 h-4 text-[#ff3b00] fill-[#ff3b00]" />
            <span>TechMedic Gadget Repair And Technology Company</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-['Outfit'] text-3xl md:text-5xl font-extrabold leading-tight mb-5 text-white tracking-tight max-w-4xl">
            Restoring Your Devices with Trusted<br className="hidden md:block" />
            {" "}Experts & Advanced Repair Technology
          </h1>

          {/* Features Row */}
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-5 mb-6">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Check className="w-3.5 h-3.5 text-[#ff5e28]" />
              <span>Fast Repair Service</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Check className="w-3.5 h-3.5 text-[#ff5e28]" />
              <span>Certified Expert Technicians</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Check className="w-3.5 h-3.5 text-[#ff5e28]" />
              <span>Reliable Quality Guarantee</span>
            </div>
          </div>

          {/* Call To Action Button */}
          <Link
            href="#"
            className="bg-[#1788A9] hover:bg-[#1da2c8] text-white font-extrabold text-xs px-6 py-3 rounded-full inline-flex items-center gap-2 tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(23,136,169,0.45)] hover:shadow-[0_6px_28px_rgba(23,136,169,0.75)] hover:-translate-y-0.5"
          >
            <ArrowRight className="w-4 h-4" />
            BRING YOUR TROUBLED DEVICE
          </Link>
        </div>

        {/* Person Technician Image Wrapper */}
        <div className="flex justify-center items-end w-full pointer-events-none z-20 mt-auto relative">
          <img
            src="/images/hero/person.png"
            alt="Technician Person"
            className="max-h-[280px] w-auto object-contain object-bottom block relative z-10 -translate-y-5"
            onError={(e) => {
              (e.currentTarget as HTMLElement).style.display = "none";
            }}
          />
        </div>
      </div>

      {/* Bottom White Wave SVG Shape Layer */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[65px]"
        >
          <path
            d="M0,90 L170,90 L310,35 L450,90 L750,90 L890,35 L1030,90 L1200,90 L1200,120 L0,120 Z"
            fill="#ffffff"
          ></path>
        </svg>
      </div>

    </div>
  );
}
