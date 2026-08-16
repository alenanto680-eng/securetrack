"use client";

import React, { useState } from "react";
import { MessageCircle, Phone, Mail, Share2, Check } from "lucide-react";

export default function RightFloatingSidebar() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Secure Track",
          text: "Secure Track - IT Solutions & Printer Services",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share failed or cancelled", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy", err);
      }
    }
  };

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col shadow-2xl rounded-l-2xl overflow-hidden border-l border-y border-white/20 transition-all duration-300">
      {/* Item 1: Chat / WhatsApp */}
      <a
        href="https://wa.me/96597200543"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat with us"
        className="w-12 h-12 bg-[#1788A9] hover:bg-[#13718d] text-white flex items-center justify-center transition-colors duration-200 group relative"
      >
        <MessageCircle className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
        <span className="absolute right-14 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap shadow-md font-['Outfit']">
          Chat With Us
        </span>
      </a>

      {/* Item 2: Phone */}
      <a
        href="tel:+9652228070"
        title="Call Us"
        className="w-12 h-12 bg-[#0F6580] hover:bg-[#0c5369] text-white flex items-center justify-center transition-colors duration-200 group relative"
      >
        <Phone className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
        <span className="absolute right-14 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap shadow-md font-['Outfit']">
          Call Us
        </span>
      </a>

      {/* Item 3: Email */}
      <a
        href="mailto:support@securetrack-kw.com"
        title="Email Us"
        className="w-12 h-12 bg-[#0C4C61] hover:bg-[#093d4e] text-white flex items-center justify-center transition-colors duration-200 group relative"
      >
        <Mail className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
        <span className="absolute right-14 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap shadow-md font-['Outfit']">
          Email Us
        </span>
      </a>

      {/* Item 4: Share */}
      <button
        onClick={handleShare}
        title="Share"
        className="w-12 h-12 bg-[#072F3C] hover:bg-[#05212b] text-white flex items-center justify-center transition-colors duration-200 group relative cursor-pointer"
      >
        {copied ? (
          <Check className="w-5 h-5 text-emerald-400" />
        ) : (
          <Share2 className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
        )}
        <span className="absolute right-14 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap shadow-md font-['Outfit']">
          {copied ? "Link Copied!" : "Share Page"}
        </span>
      </button>
    </div>
  );
}
