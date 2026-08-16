"use client";

import React from "react";
import SalesPageTemplate from "./SalesPageTemplate";
import { Monitor, Wrench, ShieldCheck } from "lucide-react";

export default function Lenovo() {
  return (
    <SalesPageTemplate
      titlePrefix="Expert Care for the"
      brandName="Lenovo Desktop & Laptops"
      titleSuffix=""
      brandColor="text-[#1788A9]"
      description="At Secure Track, we offer a wide range of Lenovo consumer and commercial PCs, laptops, and enterprise servers, catering to both individual users and businesses. Whether you need high-performance ThinkPad laptops, reliable desktops, or enterprise-grade servers, we provide the latest Lenovo technology to support your operational needs. Our solutions include consultation, sales, installation, and after-sales support, ensuring that you get the right hardware for maximum efficiency and productivity."
      imageSrc="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=1200&auto=format&fit=crop"
      buttonText="Explore Lenovo Solutions"
      features={[
        {
          icon: Monitor,
          title: "Expert Sales & Setup",
          description: "Expert sales and setup for Lenovo desktops, laptops, and servers.",
        },
        {
          icon: Wrench,
          title: "Certified Maintenance",
          description: "Certified maintenance and repair for ThinkPad and IdeaPad series.",
        },
        {
          icon: ShieldCheck,
          title: "Complete Support",
          description: "Complete warranty, upgrade, and performance optimization support.",
        },
      ]}
    />
  );
}

