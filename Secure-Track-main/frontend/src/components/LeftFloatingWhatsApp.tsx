'use client';

import React from 'react';

export default function LeftFloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/96597200543"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-10 left-6 z-50 flex items-center justify-center w-16 h-16 rounded-full overflow-hidden transition-all duration-300 hover:scale-110 group drop-shadow-xl"
    >
      <img
        src="/images/socialmedia_icons/whatsapp.png"
        alt="WhatsApp"
        className="w-full h-full object-contain scale-90 rounded-full group-hover:rotate-6 transition-transform duration-300"
      />
      
      {/* Tooltip on hover */}
      <span className="absolute left-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg pointer-events-none">
        Chat with us on WhatsApp
      </span>
    </a>
  );
}
