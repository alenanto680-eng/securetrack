import React from "react";
import Navbar from "@/components/Navbar";
import ContactSection from "@/views/ContactSection/ContactPage";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div>
        <Navbar />
        <div className="pt-20">
          <ContactSection />
        </div>
      </div>
      <Footer />
    </div>
  );
}
