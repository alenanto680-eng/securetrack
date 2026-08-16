"use client";

import React from "react";
import { Target, Eye, Gem } from "lucide-react";

export default function QualityLeaderSection() {
  return (
    <div className="w-full mt-32 sm:mt-44 mb-12 flex flex-col items-center max-w-[1200px] mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1128] tracking-tight mb-4 font-['Outfit']">
          We&apos;re a <span className="text-[#1788A9]">Recognized &amp; Quality</span> Leader
        </h2>
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
          Delivering enterprise-grade IT solutions, certified technical excellence, and proactive support tailored to empower your business growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {/* CARD 1: MISSION */}
        <div className="bg-white rounded-xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100">
          <div
            className="h-[180px] relative flex justify-center items-center bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` }}
          >
            <div className="absolute inset-0 bg-black/20" />
            <h2 className="text-white text-2xl font-extrabold tracking-wider uppercase z-10 drop-shadow-md font-['Outfit']">
              MISSION
            </h2>
          </div>
          <div className="bg-[#fafafa] pt-14 pb-8 px-6 text-center flex-grow relative flex flex-col items-center justify-between">
            {/* Hexagon Icon Wrapper */}
            <div className="absolute -top-[45px] left-1/2 -translate-x-1/2 w-[100px] h-[115px] flex justify-center items-center z-20">
              <svg className="absolute w-[100px] h-[115px]" viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M45.5263 2.5186C48.2917 0.922091 51.7083 0.922091 54.4737 2.5186L89.4737 22.7259C92.239 24.3224 93.9474 27.2813 93.9474 30.4744V70.8889C93.9474 74.082 92.239 77.0409 89.4737 78.6375L54.4737 98.8447C51.7083 100.441 48.2917 100.441 45.5263 98.8447L10.5263 78.6375C7.76097 77.0409 6.05256 74.082 6.05256 70.8889V30.4744C6.05256 27.2813 7.76097 24.3224 10.5263 22.7259L45.5263 2.5186Z" fill="#fafafa" />
              </svg>
              <div className="w-[80px] h-[92px] relative flex items-center justify-center z-10">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#38bdf8" d="M45.5263 2.5186C48.2917 0.922091 51.7083 0.922091 54.4737 2.5186L89.4737 22.7259C92.239 24.3224 93.9474 27.2813 93.9474 30.4744V70.8889C93.9474 74.082 92.239 77.0409 89.4737 78.6375L54.4737 98.8447C51.7083 100.441 48.2917 100.441 45.5263 98.8447L10.5263 78.6375C7.76097 77.0409 6.05256 74.082 6.05256 70.8889V30.4744C6.05256 27.2813 7.76097 24.3224 10.5263 22.7259L45.5263 2.5186Z" />
                </svg>
                <Target className="w-9 h-9 text-white relative z-20 -mt-2.5" />
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our mission is to deliver trusted, high-quality repair and maintenance solutions for PCs and printers. We aim to ensure customer satisfaction through quick turnaround, expert service, and genuine parts for every device we handle.
            </p>
          </div>
        </div>

        {/* CARD 2: VISION */}
        <div className="bg-white rounded-xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100">
          <div
            className="h-[180px] relative flex justify-center items-center bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1557672172-298e090bd0f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` }}
          >
            <div className="absolute inset-0 bg-black/20" />
            <h2 className="text-white text-2xl font-extrabold tracking-wider uppercase z-10 drop-shadow-md font-['Outfit']">
              VISION
            </h2>
          </div>
          <div className="bg-[#fafafa] pt-14 pb-8 px-6 text-center flex-grow relative flex flex-col items-center justify-between">
            {/* Hexagon Icon Wrapper */}
            <div className="absolute -top-[45px] left-1/2 -translate-x-1/2 w-[100px] h-[115px] flex justify-center items-center z-20">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M45.5263 2.5186C48.2917 0.922091 51.7083 0.922091 54.4737 2.5186L89.4737 22.7259C92.239 24.3224 93.9474 27.2813 93.9474 30.4744V70.8889C93.9474 74.082 92.239 77.0409 89.4737 78.6375L54.4737 98.8447C51.7083 100.441 48.2917 100.441 45.5263 98.8447L10.5263 78.6375C7.76097 77.0409 6.05256 74.082 6.05256 70.8889V30.4744C6.05256 27.2813 7.76097 24.3224 10.5263 22.7259L45.5263 2.5186Z" fill="#fafafa" />
              </svg>
              <div className="w-[80px] h-[92px] relative flex items-center justify-center z-10">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#fb7185" d="M45.5263 2.5186C48.2917 0.922091 51.7083 0.922091 54.4737 2.5186L89.4737 22.7259C92.239 24.3224 93.9474 27.2813 93.9474 30.4744V70.8889C93.9474 74.082 92.239 77.0409 89.4737 78.6375L54.4737 98.8447C51.7083 100.441 48.2917 100.441 45.5263 98.8447L10.5263 78.6375C7.76097 77.0409 6.05256 74.082 6.05256 70.8889V30.4744C6.05256 27.2813 7.76097 24.3224 10.5263 22.7259L45.5263 2.5186Z" />
                </svg>
                <Eye className="w-9 h-9 text-white relative z-20 -mt-2.5" />
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              To be the leading authorized service provider across the Gulf region, known for reliability, innovation, and customer-first support in PC and printer care—setting new benchmarks in service excellence.
            </p>
          </div>
        </div>

        {/* CARD 3: APPROACH */}
        <div className="bg-white rounded-xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100">
          <div
            className="h-[180px] relative flex justify-center items-center bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` }}
          >
            <div className="absolute inset-0 bg-black/20" />
            <h2 className="text-white text-2xl font-extrabold tracking-wider uppercase z-10 drop-shadow-md font-['Outfit']">
              OUR APPROACH
            </h2>
          </div>
          <div className="bg-[#fafafa] pt-14 pb-8 px-6 text-center flex-grow relative flex flex-col items-center justify-between">
            {/* Hexagon Icon Wrapper */}
            <div className="absolute -top-[45px] left-1/2 -translate-x-1/2 w-[100px] h-[115px] flex justify-center items-center z-20">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M45.5263 2.5186C48.2917 0.922091 51.7083 0.922091 54.4737 2.5186L89.4737 22.7259C92.239 24.3224 93.9474 27.2813 93.9474 30.4744V70.8889C93.9474 74.082 92.239 77.0409 89.4737 78.6375L54.4737 98.8447C51.7083 100.441 48.2917 100.441 45.5263 98.8447L10.5263 78.6375C7.76097 77.0409 6.05256 74.082 6.05256 70.8889V30.4744C6.05256 27.2813 7.76097 24.3224 10.5263 22.7259L45.5263 2.5186Z" fill="#fafafa" />
              </svg>
              <div className="w-[80px] h-[92px] relative flex items-center justify-center z-10">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#fb923c" d="M45.5263 2.5186C48.2917 0.922091 51.7083 0.922091 54.4737 2.5186L89.4737 22.7259C92.239 24.3224 93.9474 27.2813 93.9474 30.4744V70.8889C93.9474 74.082 92.239 77.0409 89.4737 78.6375L54.4737 98.8447C51.7083 100.441 48.2917 100.441 45.5263 98.8447L10.5263 78.6375C7.76097 77.0409 6.05256 74.082 6.05256 70.8889V30.4744C6.05256 27.2813 7.76097 24.3224 10.5263 22.7259L45.5263 2.5186Z" />
                </svg>
                <Gem className="w-9 h-9 text-white relative z-20 -mt-2.5" />
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              We follow a customer-first approach backed by advanced tools and certified engineers to ensure precise diagnostics and quick service. Our goal is to reduce device downtime, maintain consistent performance, and build lasting trust through reliable, transparent support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
