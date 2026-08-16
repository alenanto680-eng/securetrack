"use client";

import React from "react";
import SalesPageTemplate from "./SalesPageTemplate";
import { Laptop, Wrench, ShieldCheck } from "lucide-react";

export default function HP() {
  return (
    <SalesPageTemplate
      titlePrefix="Expert Care for the"
      brandName="Latest HP Devices & Technology"
      titleSuffix=""
      brandColor="text-[#1788A9]"
      description="At Secure Track, we are an authorized reseller of HP products, offering a complete range of PCs, printers, workstations and plotters to meet the diverse needs of businesses and professionals. Whether you require high-performance workstations for demanding applications, we provide the latest HP technology with expert guidance. Our team ensures seamless sales, installation, and after-sales support, delivering tailored solutions to enhance productivity and efficiency."
      imageSrc="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1200&auto=format&fit=crop"
      buttonText="Explore HP Solutions"
      features={[
        {
          icon: Laptop,
          title: "Product Sales & Setup",
          description: "Comprehensive HP product sales, setup, and configuration support.",
        },
        {
          icon: Wrench,
          title: "Certified Service",
          description: "Certified service for HP PCs, printers, plotters, and workstations.",
        },
        {
          icon: ShieldCheck,
          title: "Maintenance & Optimization",
          description: "End-to-end warranty, maintenance, and performance optimization.",
        },
      ]}
    />
  );
}

