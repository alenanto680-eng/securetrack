"use client";

import React from "react";
import Link from "next/link";

const services = [
  {
    id: "01",
    titleLine1: "Annual Maintenance",
    titleLine2: "contract – AMC",
    titleY1: "88",
    titleY2: "116",
    rectY: "134",
    stroke: "#38bdf8",
    strokeLight: "#e0f2fe",
    gradStart: "#0284c7",
    gradEnd: "#38bdf8",
    image: "/images/service/Annual Maintenance.png",
    href: "/services/annual-maintenance",
  },
  {
    id: "02",
    titleLine1: "Vendor Warranty",
    titleLine2: "Extension",
    titleY1: "88",
    titleY2: "116",
    rectY: "134",
    stroke: "#60a5fa",
    strokeLight: "#eff6ff",
    gradStart: "#2563eb",
    gradEnd: "#60a5fa",
    image: "/images/service/Vendor Warranty.png",
    href: "/services/vendor-warranty-extension",
  },
  {
    id: "03",
    titleLine1: "Pick-Up & Return",
    titleLine2: "Service (PUR )",
    titleY1: "88",
    titleY2: "116",
    rectY: "134",
    stroke: "#c084fc",
    strokeLight: "#f3e8ff",
    gradStart: "#9333ea",
    gradEnd: "#c084fc",
    image: "/images/service/Pick-Up & Return.png",
    href: "/services/professional-services",
  },
  {
    id: "04",
    titleLine1: "Data Recovery",
    titleLine2: "Services",
    titleY1: "88",
    titleY2: "116",
    rectY: "134",
    stroke: "#4ade80",
    strokeLight: "#f0fdf4",
    gradStart: "#16a34a",
    gradEnd: "#4ade80",
    image: "/images/service/Data Recovery.png",
    href: "/services/data-recovery",
  },
  {
    id: "05",
    titleLine1: "MPS (Manage Print",
    titleLine2: "Solution)",
    titleY1: "88",
    titleY2: "116",
    rectY: "134",
    stroke: "#fb923c",
    strokeLight: "#fff7ed",
    gradStart: "#ea580c",
    gradEnd: "#fb923c",
    image: "/images/service/MPS .png",
    href: "/services/mps",
  },
  {
    id: "06",
    titleLine1: "Networking",
    titleLine2: null,
    titleY1: "88",
    titleY2: null,
    rectY: "108",
    stroke: "#2dd4bf",
    strokeLight: "#f0fdfa",
    gradStart: "#0d9488",
    gradEnd: "#2dd4bf",
    image: "/images/service/Networking.png",
    href: "/services/networking",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white text-slate-800 antialiased">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
          <span className="text-[#1788A9] text-[13px] font-black tracking-widest uppercase font-['Outfit']">
            OUR SERVICES
          </span>
          <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-[#0f172a] tracking-tight font-['Outfit'] mb-3">
          We Provide <span className="text-[#1788A9]">The Best Services</span>
        </h2>
        <p className="text-slate-500 font-medium text-sm sm:text-[15px] leading-relaxed max-w-xl mx-auto">
          Comprehensive, high-performance IT and device maintenance solutions tailored to satisfy your business needs.
        </p>
      </div>

      {/* Services Grid (2 rows x 3 columns) */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 lg:gap-x-6 gap-y-1 sm:gap-y-2 w-full">
        {services.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group relative w-full filter drop-shadow-[0_8px_20px_rgba(0,0,0,0.05)] cursor-pointer block"
          >
            <svg
              className="w-full h-auto block"
              viewBox="0 0 520 330"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id={`grad${item.id}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor={item.gradStart} />
                  <stop offset="100%" stopColor={item.gradEnd} />
                </linearGradient>
                <filter
                  id={`shadow${item.id}`}
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feDropShadow
                    dx="0"
                    dy="6"
                    stdDeviation="8"
                    floodColor={item.gradStart}
                    floodOpacity="0.25"
                  />
                </filter>
                <clipPath id={`clip${item.id}`}>
                  <circle cx="112" cy="162" r="58" />
                </clipPath>
              </defs>

              {/* Card Outer Contour (Right side height slightly increased: top 22, bottom 302) */}
              <path
                d="M 445,22 C 320,22 180,35 135,65 C 90,95 38,120 38,162 C 38,204 90,229 135,259 C 180,289 300,302 465,302 C 492,296 502,280 502,250 L 502,36 C 502,28 496,22 488,22 Z"
                fill="#ffffff"
                stroke={item.stroke}
                strokeWidth="2"
              />

              {/* Ribbon Badge (Updated Y for top 22 boundary) */}
              <path
                d="M 445,22 L 488,22 C 496,22 502,28 502,36 L 502,65 C 492,65 472,59 460,43 C 452,31 447,21 445,22 Z"
                fill={`url(#grad${item.id})`}
              />
              <text
                x="482"
                y="43"
                fill="#ffffff"
                fontSize="13"
                fontWeight="800"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                {item.id}
              </text>

              {/* Left Circular Icon Container */}
              <circle
                cx="112"
                cy="162"
                r="64"
                fill="#ffffff"
                filter={`url(#shadow${item.id})`}
              />
              <circle
                cx="112"
                cy="162"
                r="58"
                fill="#ffffff"
                stroke={item.strokeLight}
                strokeWidth="2"
              />

              {/* Service Image */}
              <image
                href={item.image}
                x="54"
                y="104"
                width="116"
                height="116"
                opacity="0.78"
                clipPath={`url(#clip${item.id})`}
                preserveAspectRatio="xMidYMid meet"
              />

              {/* Card Title & Accent Line */}
              <text
                x="220"
                y={item.titleY1}
                fill="#0a192f"
                fontSize="23"
                fontWeight="800"
                fontFamily="sans-serif"
              >
                {item.titleLine1}
              </text>
              {item.titleLine2 && (
                <text
                  x="220"
                  y={item.titleY2!}
                  fill="#0a192f"
                  fontSize="23"
                  fontWeight="800"
                  fontFamily="sans-serif"
                >
                  {item.titleLine2}
                </text>
              )}
              <rect
                x="220"
                y={item.rectY}
                width="46"
                height="3.5"
                rx="1.75"
                fill={item.stroke}
              />

              {/* Card Content Paragraph */}
              <text
                x="220"
                y="171"
                fill="#475569"
                fontSize="16.5"
                fontWeight="500"
                fontFamily="sans-serif"
              >
                We understand that injuries and
              </text>
              <text
                x="220"
                y="198"
                fill="#475569"
                fontSize="16.5"
                fontWeight="500"
                fontFamily="sans-serif"
              >
                acute pain can unexpectedly.
              </text>
              <text
                x="220"
                y="225"
                fill="#475569"
                fontSize="16.5"
                fontWeight="500"
                fontFamily="sans-serif"
              >
                Our emergency physiotherapy.
              </text>

              {/* Bottom Left Dots Trail */}
              <circle cx="30" cy="215" r="2.5" fill={item.stroke} />
              <circle cx="42" cy="238" r="3.2" fill={item.stroke} />
              <circle cx="60" cy="258" r="3.8" fill={item.stroke} />
              <circle cx="82" cy="274" r="4.4" fill={item.stroke} />
              <circle cx="110" cy="285" r="5.0" fill={item.stroke} />

              {/* Bottom Right Interactive Action Button */}
              <g
                className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-125"
                style={{ transformOrigin: "452px 264px" }}
              >
                <circle
                  cx="452"
                  cy="264"
                  r="20"
                  fill={`url(#grad${item.id})`}
                  filter={`url(#shadow${item.id})`}
                />
                <path
                  d="M445 264h14m-5-5l5 5-5 5"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </Link>
        ))}
      </div>
    </section>
  );
}
