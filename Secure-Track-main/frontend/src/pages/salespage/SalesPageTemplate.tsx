"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, ShoppingBag, Wrench, ShieldCheck, ArrowRight } from "lucide-react";

export interface SalesPageProps {
  badgeText?: string;
  titlePrefix?: string;
  brandName: string;
  titleSuffix?: string;
  brandColor?: string;
  description: string;
  imageSrc?: string;
  features?: {
    icon: React.ElementType;
    title: string;
    description: string;
  }[];
  buttonText?: string;
  ctaHref?: string;
}

export default function SalesPageTemplate({
  badgeText = "RELIABLE. POWERFUL. PRODUCTIVE.",
  titlePrefix = "Expert Care for",
  brandName,
  titleSuffix = "",
  brandColor = "text-[#1788A9]",
  description,
  imageSrc = "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1200&auto=format&fit=crop",
  features = [
    {
      icon: ShoppingBag,
      title: "Expert Sales & Setup",
      description: `Expert sales and setup for ${brandName} products, devices, and enterprise infrastructure.`,
    },
    {
      icon: Wrench,
      title: "Certified Technicians",
      description: `Certified maintenance, installation, and repairs tailored for ${brandName} solutions.`,
    },
    {
      icon: ShieldCheck,
      title: "Complete Support",
      description: "Complete warranty extension, genuine upgrades, and performance optimization support.",
    },
  ],
  buttonText,
  ctaHref = "/contact",
}: SalesPageProps) {
  const finalButtonText = buttonText || `Explore ${brandName} Solutions`;

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans flex flex-col justify-between overflow-hidden">
      <div>
        <Navbar />

        {/* Hero Section Container */}
        <main className="pt-32 sm:pt-40 pb-28 sm:pb-36 mb-12 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto relative flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch relative z-10 my-auto">
            {/* Left Image Showcase Card */}
            <div className="lg:col-span-6 relative flex flex-col h-full min-h-[360px]">
              <div className="relative overflow-hidden w-full h-full shadow-lg rounded-3xl flex-1">
                <img
                  src={imageSrc}
                  alt={`${brandName} Showcase`}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </div>
            </div>

            {/* Right Details Column */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full">
              <div>
                {/* Main Heading */}
                <h1 className="text-2xl sm:text-3xl lg:text-[32px] font-black text-slate-900 tracking-tight leading-[1.18] font-['Outfit'] mb-2">
                  {titlePrefix} <span className={brandColor}>{brandName}</span> {titleSuffix}
                </h1>

                {/* Underline Bar */}
                <div className="w-10 h-1 bg-[#1788A9] rounded-full mb-3" />

                {/* Description Body */}
                <p className="text-slate-600 font-medium text-xs sm:text-sm leading-relaxed mb-5">
                  {description}
                </p>

                {/* Features List */}
                <div className="space-y-3.5">
                  {features.map((feat, idx) => {
                    const IconComponent = feat.icon;
                    return (
                      <div key={idx} className="flex items-start gap-3.5 group pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                        <div className="w-9 h-9 rounded-full bg-blue-50/80 border border-blue-100/80 flex items-center justify-center text-[#1788A9] flex-shrink-0 group-hover:bg-[#1788A9] group-hover:text-white transition-colors duration-300 shadow-xs">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 font-['Outfit'] mb-0.5">
                            {feat.title}
                          </h4>
                          <p className="text-[11px] sm:text-xs text-slate-500 font-normal leading-snug">
                            {feat.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CTA Action Button (Anchors exact bottom edge) */}
              <div className="pt-4">
                <a
                  href={ctaHref}
                  className="inline-flex items-center gap-2.5 bg-[#1788A9] hover:bg-[#116a85] text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-md shadow-teal-500/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 font-['Outfit'] group"
                >
                  <span>{finalButtonText}</span>
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-[#1788A9] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
