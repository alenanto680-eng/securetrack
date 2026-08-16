"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Wrench,
  ShieldCheck,
  Printer,
  Network,
  Database,
  UserCheck,
  Scan,
  Clock,
  Calendar,
  Headphones,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function ProfessionalServices() {
  const badgeText = "RELIABLE IT CARE, YEAR-ROUND";
  const title = "PS (Professional Services)";
  const description =
    "Secure Track has a proven record that leverages our technical competence, reliability and sustainability, we have partnered many such company across Kuwait.";
  const cardNotice =
    "Professional services deliver specialized expertise to help organizations manage critical parts of their IT infrastructure. We provide tailored solutions including Helpdesk, Break/Fix, hardware support, resident engineers, and outsourced technical manpower. Offered as complementary add-ons or standalone contracts across public and private sectors. Unlike traditional billable-hour models, Secure Track provides these services at predictable, fixed prices.";
  const imageSrc =
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop";
  const whyChooseTitle = "Why Choose PS (Professional Services)?";
  const whyChooseItems = [
    "End-to-end IT consulting, deployment, and implementation support.",
    "On-site and remote technical assistance by certified professionals.",
    "Resident engineer and outsourced manpower for continuous operations.",
    "Customizable support packages for Helpdesk and Break/Fix services.",
    "Hardware installation, configuration, and lifecycle management.",
    "Streamlined project management ensuring timely and quality delivery.",
    "Dedicated account management and performance reporting.",
    "Flexible engagement models — hourly, fixed-price, or contract-based.",
  ];

  const otherServices = [
    {
      icon: Wrench,
      title: "Annual Maintenance",
      desc: "Reliable maintenance for your IT systems.",
      href: "/services/annual-maintenance",
      active: false,
    },
    {
      icon: ShieldCheck,
      title: "Vendor Warranty Extension",
      desc: "Extended warranty for greater peace of mind.",
      href: "/services/vendor-warranty-extension",
      active: false,
    },
    {
      icon: Printer,
      title: "MPS (Manage Print Solution)",
      desc: "Smart print solutions for your business.",
      href: "/services/mps",
      active: false,
    },
    {
      icon: Network,
      title: "Networking",
      desc: "Seamless & secure networking solutions.",
      href: "/services/networking",
      active: false,
    },
    {
      icon: Database,
      title: "Data Recovery Services",
      desc: "Recover your important data with confidence.",
      href: "/services/data-recovery",
      active: false,
    },
    {
      icon: UserCheck,
      title: "PS (Professional Services)",
      desc: "Expert IT services tailored to your needs.",
      href: "/services/professional-services",
      active: true,
    },
    {
      icon: Scan,
      title: "Contex – Market Leader In Large Format Scanning",
      desc: "High-quality scanning for wide-format needs.",
      href: "#",
      active: false,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="pt-36 sm:pt-44 pb-20 px-4 sm:px-6 lg:px-8 max-w-[1180px] mx-auto">
          {/* Top Hero Banner */}
          <div className="relative mb-24">
            <div className="relative bg-gradient-to-r from-[#06142e] via-[#0b2447] to-[#1788A9] rounded-3xl overflow-hidden shadow-2xl text-white min-h-[300px] sm:min-h-[330px] flex items-center p-7 sm:p-10 lg:p-11">
              <div className="absolute right-0 top-0 w-full sm:w-1/2 h-full opacity-35 mix-blend-overlay pointer-events-none">
                <img
                  src={imageSrc}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative z-10 max-w-2xl sm:max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-cyan-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{badgeText}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-4xl font-black font-['Outfit'] leading-tight mb-3.5">
                  {title}
                </h1>

                <div className="w-12 h-1 bg-cyan-400 rounded-full mb-4" />

                <p className="text-slate-200 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                  {description}
                </p>
              </div>
            </div>

            {/* Floating White Card Overlay */}
            <div className="relative -mt-10 sm:-mt-12 max-w-3xl mx-auto px-4 z-20">
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xl border border-slate-100 flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1788A9] flex-shrink-0">
                  <UserCheck className="w-6 h-6" />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
                  {cardNotice}
                </p>
              </div>
            </div>
          </div>

          {/* "Our Services" Grid */}
          <div className="mb-20">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] mb-2">
                Our Services
              </h2>
              <div className="w-10 h-1 bg-[#1788A9] rounded-full mx-auto" />
            </div>

            {/* Top 4 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {otherServices.slice(0, 4).map((srv, idx) => {
                const IconComp = srv.icon;
                return (
                  <Link
                    key={idx}
                    href={srv.href}
                    className={`block bg-white p-6 rounded-2xl border text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group ${
                      srv.active
                        ? "border-[#1788A9] ring-2 ring-[#1788A9]/20 shadow-md"
                        : "border-slate-100 shadow-sm"
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1788A9] mx-auto mb-4 group-hover:bg-[#1788A9] group-hover:text-white transition-colors">
                      <IconComp className="w-7 h-7" />
                    </div>
                    <h3 className="text-sm font-black text-slate-900 font-['Outfit'] mb-1">
                      {srv.title}
                    </h3>
                    <div className="w-6 h-0.5 bg-[#1788A9] rounded-full mx-auto mb-2" />
                    <p className="text-xs text-slate-500 font-normal leading-relaxed">
                      {srv.desc}
                    </p>
                  </Link>
                );
              })}
            </div>

            {/* Bottom 3 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {otherServices.slice(4).map((srv, idx) => {
                const IconComp = srv.icon;
                return (
                  <Link
                    key={idx}
                    href={srv.href}
                    className={`block bg-white p-6 rounded-2xl border text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group ${
                      srv.active
                        ? "border-[#1788A9] ring-2 ring-[#1788A9]/20 shadow-md"
                        : "border-slate-100 shadow-sm"
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1788A9] mx-auto mb-4 group-hover:bg-[#1788A9] group-hover:text-white transition-colors">
                      <IconComp className="w-7 h-7" />
                    </div>
                    <h3 className="text-sm font-black text-slate-900 font-['Outfit'] mb-1">
                      {srv.title}
                    </h3>
                    <div className="w-6 h-0.5 bg-[#1788A9] rounded-full mx-auto mb-2" />
                    <p className="text-xs text-slate-500 font-normal leading-relaxed">
                      {srv.desc}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* "Why Choose..." Section */}
          <div className="bg-gradient-to-br from-blue-50/60 via-slate-50 to-teal-50/40 rounded-3xl p-8 sm:p-12 lg:p-14 border border-blue-100/60 mb-20 shadow-xs">
            <div className="text-center mb-10">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 font-['Outfit'] mb-3">
                {whyChooseTitle}
              </h2>
              <div className="w-12 h-1 bg-[#1788A9] rounded-full mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-5xl mx-auto">
              {whyChooseItems.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#1788A9] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Opening Hours Widget */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 items-center text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1788A9]">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="text-base font-black text-slate-900 font-['Outfit']">
                  Opening Hours
                </h3>
              </div>

              <div className="sm:border-l sm:border-slate-100 sm:pl-6 text-center">
                <Calendar className="w-5 h-5 text-[#1788A9] mx-auto mb-1" />
                <span className="block text-xs font-bold text-slate-900">
                  Mon to Fri
                </span>
                <span className="block text-xs text-slate-500 font-medium">
                  10:00 AM – 6:00 PM
                </span>
              </div>

              <div className="sm:border-l sm:border-slate-100 sm:pl-6 text-center">
                <Calendar className="w-5 h-5 text-[#1788A9] mx-auto mb-1" />
                <span className="block text-xs font-bold text-slate-900">
                  Sat
                </span>
                <span className="block text-xs text-slate-500 font-medium">
                  10:00 AM – 3:00 PM
                </span>
              </div>

              <div className="sm:border-l sm:border-slate-100 sm:pl-6 text-center">
                <Calendar className="w-5 h-5 text-red-500 mx-auto mb-1" />
                <span className="block text-xs font-bold text-slate-900">
                  Sun
                </span>
                <span className="block text-xs text-red-500 font-bold">
                  Closed
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Dark CTA Banner */}
          <div className="bg-gradient-to-r from-[#06142e] via-[#0A1128] to-[#1788A9] rounded-3xl p-6 sm:p-10 shadow-xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-cyan-300 flex-shrink-0">
                <Headphones className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold font-['Outfit'] mb-1">
                  Need Expert IT Support?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-normal">
                  Get in touch with Secure Track for quick professional setup, and reliable maintenance of your IT devices and network infrastructure.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-white text-[#1788A9] hover:bg-cyan-50 font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-all duration-300 hover:scale-105 flex-shrink-0 font-['Outfit']"
            >
              <span>Request a Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
