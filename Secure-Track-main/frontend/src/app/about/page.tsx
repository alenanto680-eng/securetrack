import React from "react";
import Navbar from "@/components/Navbar";
import AboutSection from "@/pages/AboutSection";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div>
        <Navbar />
        <div className="pt-24 sm:pt-28">
          <AboutSection />
        </div>
      </div>
      <Footer />
    </div>
  );
}
