"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, PhoneCall } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [salesOpen, setSalesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeScrolled = mounted && isScrolled;
  const isLightPage =
    mounted &&
    !!pathname &&
    (pathname === "/contact" ||
      pathname === "/premium-paid-service" ||
      pathname === "/about" ||
      pathname.startsWith("/sales") ||
      pathname.startsWith("/services"));
  const useDarkText = isLightPage && !activeScrolled;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 flex justify-between items-center px-6 md:px-20 py-6 ${
        activeScrolled
          ? "bg-[#0c3740]/95 backdrop-blur-md text-white shadow-lg"
          : isLightPage
          ? "bg-white/95 backdrop-blur-md text-slate-900 shadow-sm"
          : "bg-transparent text-white"
      }`}
    >
      {/* Brand Logo */}
      <Link href="/" className="flex items-center gap-3 text-decoration-none">
        <img
          src="/images/logo/logo.png"
          alt="SecureTrack Logo"
          className="h-12 w-auto object-contain"
          onError={(e) => {
            (e.currentTarget as HTMLElement).style.display = "none";
          }}
        />
        <div
          className={`font-['Outfit'] font-extrabold text-3xl tracking-tight ${
            useDarkText ? "text-[#0a192f]" : "text-white"
          }`}
        >
          Secure<span className="text-cyan-400">Track</span>
        </div>
      </Link>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:flex items-center gap-9">
        {/* 1. Home */}
        <Link
          href="/"
          className={`text-base font-semibold transition-colors duration-300 ${
            useDarkText
              ? "text-slate-800 hover:text-[#1788A9]"
              : "text-[#d1e5e8] hover:text-white"
          }`}
        >
          Home
        </Link>

        {/* 2. About Us */}
        <Link
          href="/about"
          className={`text-base font-semibold transition-colors duration-300 ${
            useDarkText
              ? "text-slate-800 hover:text-[#1788A9]"
              : "text-[#d1e5e8] hover:text-white"
          }`}
        >
          About Us
        </Link>

        {/* 3. Sales (Dropdown) */}
        <div
          className="relative group py-2"
          onMouseEnter={() => setSalesOpen(true)}
          onMouseLeave={() => setSalesOpen(false)}
        >
          <button
            type="button"
            onClick={() => setSalesOpen(!salesOpen)}
            className={`text-base font-semibold flex items-center gap-1 transition-colors duration-300 cursor-pointer ${
              useDarkText
                ? "text-slate-800 hover:text-[#1788A9]"
                : "text-[#d1e5e8] hover:text-white"
            }`}
          >
            Sales <ChevronDown className={`w-4.5 h-4.5 transition-transform duration-200 ${salesOpen ? "rotate-180" : ""}`} />
          </button>

          {salesOpen && (
            <div className="absolute top-full left-0 pt-1 w-52 z-50">
              <div className="bg-white text-slate-800 rounded-xl shadow-xl border border-gray-100 py-2">
                <Link
                  href="/sales/hp"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setSalesOpen(false)}
                >
                  HP
                </Link>
                <Link
                  href="/sales/lenovo"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setSalesOpen(false)}
                >
                  Lenovo Desktop &amp; Laptops
                </Link>
                <Link
                  href="/sales/ibm"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setSalesOpen(false)}
                >
                  IBM
                </Link>
                <Link
                  href="/sales/genuine-parts-sales"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setSalesOpen(false)}
                >
                  Genuine Parts Sales
                </Link>
                <Link
                  href="/sales/firewall"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setSalesOpen(false)}
                >
                  Firewall
                </Link>
                <Link
                  href="/sales/switches"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setSalesOpen(false)}
                >
                  Switches
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* 4. Services (Dropdown) */}
        <div
          className="relative group py-2"
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >
          <button
            type="button"
            onClick={() => setServicesOpen(!servicesOpen)}
            className={`text-base font-semibold flex items-center gap-1 transition-colors duration-300 cursor-pointer ${
              useDarkText
                ? "text-slate-800 hover:text-[#1788A9]"
                : "text-[#d1e5e8] hover:text-white"
            }`}
          >
            Services <ChevronDown className={`w-4.5 h-4.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
          </button>

          {servicesOpen && (
            <div className="absolute top-full left-0 pt-1 w-56 z-50">
              <div className="bg-white text-slate-800 rounded-xl shadow-xl border border-gray-100 py-2">
                <Link
                  href="/services/annual-maintenance"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setServicesOpen(false)}
                >
                  Annual Maintenance
                </Link>
                <Link
                  href="/services/vendor-warranty-extension"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setServicesOpen(false)}
                >
                  Vendor Warranty Extension
                </Link>
                <Link
                  href="/services/mps"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setServicesOpen(false)}
                >
                  MPS (Manage Print Solution)
                </Link>
                <Link
                  href="/services/networking"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setServicesOpen(false)}
                >
                  Networking
                </Link>
                <Link
                  href="/services/data-recovery"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setServicesOpen(false)}
                >
                  Data Recovery Services
                </Link>
                <Link
                  href="/services/professional-services"
                  className="block px-4 py-2.5 text-xs font-semibold hover:bg-teal-50 hover:text-[#1788A9] transition-colors"
                  onClick={() => setServicesOpen(false)}
                >
                  PS (Professional Services)
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* 5. Contact Us */}
        <Link
          href="/contact"
          className={`text-base font-semibold transition-colors duration-300 ${
            useDarkText
              ? "text-slate-800 hover:text-[#1788A9]"
              : "text-[#d1e5e8] hover:text-white"
          }`}
        >
          Contact Us
        </Link>

        {/* 6. Premium Paid Service */}
        <Link
          href="/premium-paid-service"
          className="text-base font-bold tracking-tight text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
        >
          Premium Paid Service
        </Link>
      </nav>

      {/* Quote / Contact Phone Button */}
      <a
        href="tel:+96597200543"
        className="bg-[#1788A9] hover:bg-[#1da2c8] text-white font-bold text-sm md:text-base px-5.5 py-2.5 rounded-full inline-flex items-center gap-2 transition-all duration-300 shadow-[0_4px_15px_rgba(23,136,169,0.45)] hover:shadow-[0_6px_25px_rgba(23,136,169,0.75)]"
      >
        <span>+965 97200543</span>
        <PhoneCall className="w-4.5 h-4.5" />
      </a>
    </header>
  );
}
