"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function AboutSection() {
  const [teamMembers, setTeamMembers] = useState(0);
  const [happyClients, setHappyClients] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setTeamMembers(Math.min(Math.ceil(progress * 150), 150));
      setHappyClients(Math.min(Math.ceil(progress * 2000), 2000));
      setSatisfaction(Math.min(Math.ceil(progress * 99), 99));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="pt-20 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-24 relative overflow-hidden bg-white text-slate-800">
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#e2e8f0 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          {/* Left Column: Image Grid + Interactive Badge */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-2 relative max-w-lg mx-auto lg:max-w-none">
              {/* Top Left Image */}
              <div className="col-span-8 relative group overflow-hidden rounded-tl-[75px] rounded-tr-2xl rounded-bl-2xl rounded-br-2xl shadow-md bg-slate-200 h-44 sm:h-56">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Team collaboration"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Top Right Image */}
              <div className="col-span-4 relative group overflow-hidden rounded-tr-[75px] rounded-tl-2xl rounded-bl-2xl rounded-br-2xl shadow-md bg-slate-200 h-44 sm:h-56">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
                  alt="Businessman executive"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Bottom Left Image */}
              <div className="col-span-5 relative group overflow-hidden rounded-bl-[75px] rounded-tl-2xl rounded-tr-2xl rounded-br-2xl shadow-md bg-slate-200 h-44 sm:h-56">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
                  alt="Professional woman on laptop"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Bottom Right Image */}
              <div className="col-span-7 relative group overflow-hidden rounded-br-[75px] rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl shadow-md bg-slate-200 h-44 sm:h-56">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80"
                  alt="Colleagues discussing work"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Interactive Circular "15+ Years Experience" Badge */}
              <div className="absolute top-1/2 left-[67%] -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer group">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[#1788A9] rounded-full shadow-lg p-1 transition-transform duration-300 group-hover:scale-105 border-4 border-white">
                    <svg
                      className="w-full h-full animate-[spin_14s_linear_infinite]"
                      viewBox="0 0 100 100"
                    >
                      <path
                        id="textPath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="none"
                      />
                      <text
                        fill="white"
                        fontSize="9"
                        fontWeight="700"
                        letterSpacing="1.8"
                      >
                        <textPath href="#textPath" startOffset="0%">
                          15+ YEARS EXPERIENCE • 15+ YEARS EXPERIENCE •
                        </textPath>
                      </text>
                    </svg>
                  </div>

                  <div className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 bg-[#0f172a] rounded-full flex items-center justify-center shadow-inner group-hover:bg-black transition-colors duration-200">
                    <ArrowUpRight className="text-white w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: About Content & Stats */}
          <div className="lg:col-span-6 relative flex flex-col justify-center">
            {/* Subtitle Badge */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
              <span className="text-[#1788A9] text-xs font-black tracking-widest uppercase font-['Outfit']">
                ABOUT SECURETRACK
              </span>
              <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0f172a] leading-[1.18] font-['Outfit'] mb-5">
              Meet <span className="text-[#1788A9]">SecureTrack Experts</span>
            </h2>

            {/* Body Text */}
            <div className="space-y-3 text-slate-500 text-sm sm:text-base leading-relaxed mb-6 max-w-xl font-normal">
              <p>
                SecureTrack Company is a privately owned, single-source provider of advanced information technology solutions, delivering cutting-edge products and services backed by comprehensive business service level agreements (SLAs).
              </p>
              <p>
                We specialize in managed IT services, professional services, and on-demand support, offering both remote and on-site assistance for printing and networking equipment. Our solutions are designed to enhance business efficiency, security, and reliability, ensuring seamless technology operations for our clients.
              </p>
            </div>

            {/* Stats Grid with Animated Counters */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 py-3 border-y border-slate-100 mb-4 max-w-lg">
              <div className="pr-2 sm:pr-4">
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1788A9] font-['Outfit'] mb-0.5 tracking-tight">
                  {teamMembers}+
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 leading-snug">
                  Team Members
                </p>
              </div>

              <div className="px-2 sm:px-4 border-l border-slate-200">
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1788A9] font-['Outfit'] mb-0.5 tracking-tight">
                  {happyClients}+
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 leading-snug">
                  Happy Clients
                </p>
              </div>

              <div className="pl-2 sm:pl-4 border-l border-slate-200">
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1788A9] font-['Outfit'] mb-0.5 tracking-tight">
                  {satisfaction}%
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 leading-snug">
                  Client Satisfaction
                </p>
              </div>
            </div>

            {/* Call To Action Button */}
            <div className="mt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#1788A9] hover:bg-[#13708c] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md shadow-[#1788A9]/30 hover:shadow-[#1788A9]/50 hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <span>More About Us</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
