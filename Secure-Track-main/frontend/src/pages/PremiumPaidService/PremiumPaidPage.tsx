"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Send, CheckCircle2 } from "lucide-react";
import Step1ContactInfo from "./Step1ContactInfo";
import Step2SelectDetails from "./Step2SelectDetails";
import Step3ScheduleAddress from "./Step3ScheduleAddress";

export default function PremiumPaidServicePage() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    location: "Kuwait",
    device: "Laptop",
    serviceType: "Warranty service",
    pickupDate: "",
    pickupTime: "",
    pickupAmPm: "AM",
    pickupAddress: "",
    deliveryAddress: "",
    sameAddress: true,
    agreePrivacy: false,
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^A-Za-z\s]/g, "");
    setFormData((prev) => ({ ...prev, name: val }));
  };

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
    setFormData((prev) => ({ ...prev, mobile: val }));
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!formData.name.trim()) {
        setErrorMessage("Please enter your name.");
        setTimeout(() => setErrorMessage(""), 3500);
        return;
      }
      if (formData.mobile.length < 8) {
        setErrorMessage("Please enter a valid mobile number (at least 8 digits).");
        setTimeout(() => setErrorMessage(""), 3500);
        return;
      }
      if (!formData.email.trim() || !formData.email.includes("@")) {
        setErrorMessage("Please enter a valid email address.");
        setTimeout(() => setErrorMessage(""), 3500);
        return;
      }
    }
    setErrorMessage("");
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreePrivacy) {
      setErrorMessage("Please agree to the privacy policy before submitting.");
      setTimeout(() => setErrorMessage(""), 4000);
      return;
    }
    if (formData.mobile.length < 8) {
      setErrorMessage("Please enter a valid mobile number.");
      setTimeout(() => setErrorMessage(""), 4000);
      return;
    }

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setCurrentStep(1);
      setFormData({
        name: "",
        mobile: "",
        email: "",
        location: "Kuwait",
        device: "Laptop",
        serviceType: "Warranty service",
        pickupDate: "",
        pickupTime: "",
        pickupAmPm: "AM",
        pickupAddress: "",
        deliveryAddress: "",
        sameAddress: true,
        agreePrivacy: false,
      });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="pt-44 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          {/* Title Header */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
              <span className="text-[#1788A9] text-[13px] font-black tracking-widest uppercase font-['Outfit']">
                Please Fill The Form
              </span>
              <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-['Outfit']">
              Premium <span className="text-[#1788A9]">Paid Service</span>
            </h1>
          </div>

          {/* Form Container */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-100 relative">
            {errorMessage && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm font-medium rounded-xl flex items-center gap-2">
                <span>{errorMessage}</span>
              </div>
            )}

            {isSubmitted ? (
              <div className="py-16 text-center animate-fadeIn">
                <div className="w-16 h-16 bg-teal-50 text-[#1788A9] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2 font-['Outfit']">
                  Request Submitted Successfully!
                </h2>
                <p className="text-slate-500 text-sm max-w-md mx-auto">
                  Thank you for choosing our Premium Paid Service. Our team will contact you shortly to confirm details.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="min-h-[380px] flex flex-col justify-between">
                {/* STEP 1 */}
                {currentStep === 1 && (
                  <Step1ContactInfo
                    formData={formData}
                    setFormData={setFormData}
                    handleNameChange={handleNameChange}
                    handleMobileChange={handleMobileChange}
                  />
                )}

                {/* STEP 2 */}
                {currentStep === 2 && (
                  <Step2SelectDetails
                    formData={formData}
                    setFormData={setFormData}
                  />
                )}

                {/* STEP 3 */}
                {currentStep === 3 && (
                  <Step3ScheduleAddress
                    formData={formData}
                    setFormData={setFormData}
                  />
                )}

                {/* Multi-step Form Controls */}
                <div className="flex items-center justify-between pt-8 border-t border-slate-100 mt-8">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep((prev) => prev - 1)}
                      className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition cursor-pointer"
                    >
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="px-8 py-3 rounded-xl bg-[#1788A9] hover:bg-[#116a85] text-white font-semibold text-xs shadow-md transition-all cursor-pointer font-['Outfit']"
                    >
                      Next Step →
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-xl text-white font-semibold text-xs shadow-md transition-all duration-200 hover:opacity-90 flex items-center gap-2 cursor-pointer font-['Outfit']"
                      style={{
                        background: "linear-gradient(90deg, #1788A9 0%, #116a85 50%, #0A1128 100%)",
                      }}
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Request</span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
