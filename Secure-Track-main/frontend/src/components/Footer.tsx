"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#0c3740] text-slate-300 pt-16 pb-8 font-sans border-t border-[#154c58]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 text-decoration-none">
              <img
                src="/images/logo/logo.png"
                alt="SecureTrack Logo"
                className="h-10 w-auto object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = "none";
                }}
              />
              <div className="font-['Outfit'] font-extrabold text-2xl tracking-tight text-white">
                Secure<span className="text-cyan-400">Track</span>
              </div>
            </Link>

            {/* Description */}
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm italic">
              "We specialize in printer and laptop repairs, offering expert diagnostics, personalized repair solutions, and professional technical support to ensure a seamless experience and optimal device performance."
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {/* Facebook / Social */}
              <a
                href="#"
                className="w-9 h-9 rounded-full overflow-hidden block transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <img
                  src="/images/socialmedia_icons/social.png"
                  alt="Facebook"
                  className="w-full h-full object-cover rounded-full"
                />
              </a>
              {/* Twitter / X */}
              <a
                href="#"
                className="w-9 h-9 rounded-full overflow-hidden block transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <img
                  src="/images/socialmedia_icons/twitter.png"
                  alt="Twitter"
                  className="w-full h-full object-cover rounded-full"
                />
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                className="w-9 h-9 rounded-full overflow-hidden block transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <img
                  src="/images/socialmedia_icons/linkedin.png"
                  alt="LinkedIn"
                  className="w-full h-full object-cover rounded-full"
                />
              </a>
              {/* Instagram */}
              <a
                href="#"
                className="w-9 h-9 rounded-full overflow-hidden block transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <img
                  src="/images/socialmedia_icons/instagram.png"
                  alt="Instagram"
                  className="w-full h-full object-cover rounded-full"
                />
              </a>
            </div>
          </div>

          {/* Column 2: Working Hours */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-lg font-bold text-cyan-400 font-['Outfit'] tracking-wide">
              Working Hours
            </h3>
            <div className="flex flex-col gap-3 text-sm text-slate-200 mt-1">
              <p>
                <span className="font-semibold text-slate-100">Sun To Thu :</span> 8:00AM To 5:00PM
              </p>
              <p>
                <span className="font-semibold text-slate-100">Sat :</span> 8:00AM To 1:00PM
              </p>
              <p>
                <span className="font-semibold text-slate-100">Fri :</span> Closed
              </p>
            </div>
          </div>

          {/* Column 3: More Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="text-lg font-bold text-cyan-400 font-['Outfit'] tracking-wide">
              More Links
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-200">
              <li>
                <Link href="/#about" className="hover:text-cyan-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-cyan-300 transition-colors">
                  Sales
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-cyan-300 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-300 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-lg font-bold text-cyan-400 font-['Outfit'] tracking-wide">
              Contact Info
            </h3>
            <div className="flex flex-col gap-3.5 text-sm text-slate-200 mt-1">
              <div className="flex items-start gap-3">
                <img
                  src="/images/socialmedia_icons/location.png"
                  alt="Location"
                  className="w-6 h-6 object-contain flex-shrink-0 mt-0.5"
                />
                <p className="leading-snug">
                  Office number 18, Fahad complex, Mezzanin floor, Dajeej, Farwania, Kuwait
                </p>
              </div>

              <div className="flex items-start gap-3">
                <img
                  src="/images/socialmedia_icons/telephone.png"
                  alt="Phone"
                  className="w-6 h-6 object-contain flex-shrink-0 mt-0.5"
                />
                <div className="flex flex-col">
                  <span>+965 2228070</span>
                  <span>+965 97200543</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="/images/socialmedia_icons/email.png"
                  alt="Email"
                  className="w-6 h-6 object-contain flex-shrink-0"
                />
                <a href="mailto:support@securetrack-kw.com" className="hover:text-cyan-300 transition-colors">
                  support@securetrack-kw.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-[#154c58] pt-6 flex flex-col sm:flex-row items-center justify-center text-center text-sm text-slate-300">
          <p>
            Copyright 2025 <span className="font-['Outfit'] font-bold text-white">Secure<span className="text-cyan-400">Track</span></span>. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
