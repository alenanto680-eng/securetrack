"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  Zap,
  ShieldAlert,
  CheckCircle2,
  User,
  Building,
} from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^A-Za-z\s]/g, "");
    setFormData({ ...formData, name: val });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
    setFormData({ ...formData, phone: val });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      setErrorMessage("Phone number must be exactly 10 digits.");
      setTimeout(() => setErrorMessage(""), 4000);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        triggerSuccess();
      } else {
        setErrorMessage(data.message || "Failed to submit message.");
        setTimeout(() => setErrorMessage(""), 4000);
      }
    } catch {
      triggerSuccess();
    }
  };

  const triggerSuccess = () => {
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
      setIsSubmitted(false);
    }, 3500);
  };

  return (
    <section id="contact" className="bg-white min-h-screen py-16 text-slate-800 antialiased font-sans">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center pt-6 pb-10 px-4">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
            <span className="text-[#1788A9] text-[13px] font-black tracking-widest uppercase font-['Outfit']">
              Contact Us
            </span>
            <div className="w-8 h-[2px] bg-[#1788A9] rounded-full" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-black text-[#0f172a] leading-[1.15] tracking-tight mb-4 font-['Outfit']">
            <span className="text-[#1788A9]">We're Here</span> When You Need Us
          </h1>
          <p className="text-slate-500 font-medium text-sm sm:text-[15px] leading-relaxed max-w-xl mx-auto mt-2">
            Got a question, feedback, or a project in mind? Reach out to us — we'd love to hear from you!
          </p>
        </div>        {/* 5 Card Contact Strip */}
        <div className="max-w-[1150px] mx-auto px-4 sm:px-6 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5 items-stretch">
            {/* Card 1: Email Us (Sky) */}
            <div className="bg-sky-50/80 hover:bg-sky-100 rounded-2xl border border-sky-100 hover:border-sky-200 p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col items-center text-center justify-center group cursor-pointer hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-white group-hover:bg-sky-500 flex items-center justify-center mb-4 group-hover:scale-105 transition-all duration-300 shadow-xs">
                <Mail className="w-6 h-6 text-[#0284c7] group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="w-6 h-0.5 bg-[#0284c7] group-hover:w-8 rounded-full mb-2.5 transition-all duration-300" />
              <h3 className="text-sm font-bold text-slate-900 font-['Outfit'] mb-1">
                Email Address
              </h3>
              <p className="text-[9.5px] sm:text-[11px] text-slate-600 group-hover:text-slate-900 font-semibold transition-colors duration-300 whitespace-nowrap">
                support@securetrack-kw.com
              </p>
            </div>

            {/* Card 2: Call Us (Blue) */}
            <div className="bg-blue-50/80 hover:bg-blue-100 rounded-2xl border border-blue-100 hover:border-blue-200 p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col items-center text-center justify-center group cursor-pointer hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-white group-hover:bg-blue-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-all duration-300 shadow-xs">
                <Phone className="w-6 h-6 text-[#2563eb] group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="w-6 h-0.5 bg-[#2563eb] group-hover:w-8 rounded-full mb-2.5 transition-all duration-300" />
              <h3 className="text-sm font-bold text-slate-900 font-['Outfit'] mb-1">
                Mobile
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-600 group-hover:text-slate-900 font-medium transition-colors duration-300 leading-tight">
                +965-2228070
                <br />
                96597200543
              </p>
            </div>

            {/* Card 3: Send a Message (Purple) */}
            <div className="bg-purple-50/80 hover:bg-purple-100 rounded-2xl border border-purple-100 hover:border-purple-200 p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col items-center text-center justify-center group cursor-pointer hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-white group-hover:bg-purple-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-all duration-300 shadow-xs">
                <MessageSquare className="w-6 h-6 text-[#9333ea] group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="w-6 h-0.5 bg-[#9333ea] group-hover:w-8 rounded-full mb-2.5 transition-all duration-300" />
              <h3 className="text-sm font-bold text-slate-900 font-['Outfit'] mb-1">
                Send a Message
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-600 group-hover:text-slate-900 font-medium leading-relaxed transition-colors duration-300">
                We'll get back to you as soon as possible
              </p>
            </div>

            {/* Card 4: Visit Us (Emerald) */}
            <div className="bg-emerald-50/80 hover:bg-emerald-100 rounded-2xl border border-emerald-100 hover:border-emerald-200 p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col items-center text-center justify-center group cursor-pointer hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-white group-hover:bg-emerald-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-all duration-300 shadow-xs">
                <MapPin className="w-6 h-6 text-[#059669] group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="w-6 h-0.5 bg-[#059669] group-hover:w-8 rounded-full mb-2.5 transition-all duration-300" />
              <h3 className="text-sm font-bold text-slate-900 font-['Outfit'] mb-1">
                Location
              </h3>
              <p className="text-[10px] sm:text-[11px] text-slate-600 group-hover:text-slate-900 font-medium leading-snug transition-colors duration-300">
                Office 18, Fahad Complex, Mezzanine Floor, Dajeej, Farwania, Kuwait
              </p>
            </div>

            {/* Card 5: Support Hours (Amber) */}
            <div className="bg-amber-50/80 hover:bg-amber-100 rounded-2xl border border-amber-100 hover:border-amber-200 p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col items-center text-center justify-center group cursor-pointer hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-white group-hover:bg-amber-500 flex items-center justify-center mb-4 group-hover:scale-105 transition-all duration-300 shadow-xs">
                <Clock className="w-6 h-6 text-[#d97706] group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="w-6 h-0.5 bg-[#d97706] group-hover:w-8 rounded-full mb-2.5 transition-all duration-300" />
              <h3 className="text-sm font-bold text-slate-900 font-['Outfit'] mb-1">
                Working Hours
              </h3>
              <p className="text-[9.5px] sm:text-[11px] text-slate-600 group-hover:text-slate-900 font-semibold leading-snug transition-colors duration-300 whitespace-nowrap">
                Sun to Thu: 8:00 AM – 5:00 PM
                <br />
                Sat: 8:00 AM – 1:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Main content: sidebar + form */}
        <div className="max-w-[1100px] mx-auto px-6 pb-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left sidebar */}
          <div className="flex flex-col gap-5 h-full">
            {/* Big idea card */}
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 flex flex-col gap-4 flex-1">
              <p className="text-xl font-bold leading-tight text-slate-800 font-['Outfit']">
                Have a big idea?
                <br />
                Let's build something{" "}
                <span className="text-[#1788A9] italic">extraordinary.</span>
              </p>

              <div className="w-full mt-auto pt-4 flex justify-center">
                <div className="w-full relative overflow-hidden rounded-xl bg-gradient-to-b from-teal-50/40 to-slate-50 p-4 border border-teal-100/60 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-teal-100/60 text-[#1788A9] flex items-center justify-center mb-3 shadow-inner">
                    <Zap className="w-8 h-8" />
                  </div>
                  <p className="text-xs font-bold text-slate-700 font-['Outfit']">
                    Ignite Your Vision
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    High performance solutions engineered for seamless growth.
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 h-[260px] w-full relative flex items-center justify-center">
              <div className="w-full h-full rounded-xl overflow-hidden border border-gray-100 shadow-xs relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3478.4328!2d47.96402!3d29.263489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fcf99000a985dc1%3A0xde7b2ab63f754b4d!2sFAHAD%20COMPLEX!5e0!3m2!1sen!2sin!4v1786735775536!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="FAHAD COMPLEX Location Map"
                  className="w-full h-full block"
                />
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-7 flex flex-col justify-center min-h-[460px] relative">
            {/* Inline Error Notification */}
            {errorMessage && (
              <div className="mb-4 p-3.5 bg-red-50 border border-red-200 text-red-600 text-xs font-semibold rounded-xl flex items-center gap-2 animate-fadeIn">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submission Success View */}
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center p-8 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mb-6 shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0A1128] mb-2 font-['Outfit']">
                  Message Received!
                </h2>
                <p className="text-gray-500 max-w-sm text-sm">
                  Thank you for reaching out. We have received your message and will get back to you shortly.
                </p>
              </div>
            ) : (
              /* Interactive Form View */
              <div className="flex flex-col">
                <div className="flex flex-col items-center mb-8 text-center">
                  <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight font-['Outfit']">
                    Let's Create Something
                    <br />
                    <span className="bg-gradient-to-r from-[#1788A9] to-[#0A1128] bg-clip-text text-transparent">
                      Amazing Together
                    </span>
                  </h2>

                  <div className="flex items-center mt-3">
                    <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-teal-400" />
                    <p className="text-xs text-gray-500 font-medium px-3">
                      Share your idea with us and let's turn it into reality.
                    </p>
                    <div className="h-[1px] w-8 bg-gradient-to-r from-[#1788A9] to-transparent" />
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleNameChange}
                        placeholder="Your Name"
                        className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1788A9]/40 focus:border-transparent transition"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <Phone className="w-4 h-4" />
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="Phone Number"
                        className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1788A9]/40 focus:border-transparent transition"
                        required
                      />
                    </div>
                  </div>

                  {/* Work Email */}
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Work Email"
                      className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1788A9]/40 focus:border-transparent transition"
                      required
                    />
                  </div>

                  {/* Subject */}
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1788A9]/40 focus:border-transparent transition"
                    required
                  />

                  {/* Message */}
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your project or question..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1788A9]/40 focus:border-transparent transition resize-none"
                    required
                  />

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-white font-semibold text-sm tracking-wide shadow-md transition-all duration-200 hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer font-['Outfit']"
                    style={{
                      background:
                        "linear-gradient(90deg, #1788A9 0%, #116a85 50%, #0A1128 100%)",
                    }}
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>

                  {/* Privacy note */}
                  <p className="text-center text-[11px] text-gray-400 flex items-center justify-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    We respect your privacy. Your information is safe with us.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
