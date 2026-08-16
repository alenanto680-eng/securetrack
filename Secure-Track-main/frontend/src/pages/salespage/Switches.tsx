"use client";

import React from "react";
import SalesPageTemplate from "./SalesPageTemplate";
import { Network, Gauge, ShieldAlert, Cpu, Share2 } from "lucide-react";

export default function Switches() {
  return (
    <SalesPageTemplate
      titlePrefix="Expert Care for the"
      brandName="Switches"
      titleSuffix=""
      brandColor="text-[#1788A9]"
      description="At Secure Track, we provide a wide range of network switches to ensure seamless connectivity and optimal performance for your IT infrastructure. Our managed and unmanaged switches offer high-speed data transfer, scalability, and reliability, making them ideal for businesses of all sizes."
      imageSrc="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1200&auto=format&fit=crop"
      buttonText="Explore Switch Solutions"
      features={[
        {
          icon: Network,
          title: "Professional Installation",
          description: "Professional installation and configuration of Layer 2 and Layer 3 network switches.",
        },
        {
          icon: Gauge,
          title: "Performance Optimization",
          description: "Optimization of switch performance for maximum speed and minimal downtime.",
        },
        {
          icon: ShieldAlert,
          title: "VLAN & Traffic Management",
          description: "VLAN setup, port management, and traffic segmentation for secure data flow.",
        },
        {
          icon: Cpu,
          title: "Diagnostics & Network Integration",
          description: "Firmware upgrades, diagnostics, and seamless integration with routers, firewalls, and APs.",
        },
      ]}
    />
  );
}

