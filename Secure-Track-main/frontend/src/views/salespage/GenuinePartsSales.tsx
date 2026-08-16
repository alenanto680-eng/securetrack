"use client";

import React from "react";
import SalesPageTemplate from "./SalesPageTemplate";
import { CheckCircle2, ShieldCheck, RefreshCw, Truck, Shield } from "lucide-react";

export default function GenuinePartsSales() {
  return (
    <SalesPageTemplate
      titlePrefix="Expert Care for"
      brandName="Genuine Parts Sales"
      titleSuffix=""
      description="At Secure Track, we supply 100% genuine replacement parts for HP, Lenovo, IBM, Epson, and MSI devices. From screens, toners, and cartridges to motherboards and hard drives, we ensure quick delivery and seamless integration to keep your IT infrastructure running at peak performance."
      imageSrc="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=1200&auto=format&fit=crop"
      buttonText="Request Genuine Parts Quote"
      features={[
        {
          icon: CheckCircle2,
          title: "Genuine Parts Supply",
          description: "Supply and installation of 100% genuine HP, Lenovo, IBM, Epson, and MSI spare parts.",
        },
        {
          icon: ShieldCheck,
          title: "Diagnosis & Replacement",
          description: "Expert diagnosis and part replacement using authentic components.",
        },
        {
          icon: RefreshCw,
          title: "Warranty Support",
          description: "Comprehensive warranty support and post-repair performance verification.",
        },
        {
          icon: Truck,
          title: "Authorized Sourcing & Delivery",
          description: "Authorized sourcing and rapid delivery of genuine screens, motherboards, toners, and cartridges.",
        },
      ]}
    />
  );
}

