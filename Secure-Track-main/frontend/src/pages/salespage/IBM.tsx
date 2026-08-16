"use client";

import React from "react";
import SalesPageTemplate from "./SalesPageTemplate";
import { Server, Cpu, ShieldCheck } from "lucide-react";

export default function IBM() {
  return (
    <SalesPageTemplate
      titlePrefix="Expert Care for the"
      brandName="IBM"
      titleSuffix=""
      brandColor="text-[#1788A9]"
      description="At Secure Track, we provide IBM Commercial Solutions designed to enhance business efficiency, scalability, and innovation. As a trusted provider, we offer a comprehensive range of IBM enterprise servers, storage solutions, AI-powered analytics, and cloud computing services to support businesses in their digital transformation journey. Our team ensures seamless consultation, deployment, and integration of IBM technologies, helping organizations optimize their IT infrastructure, enhance security, and drive business growth with cutting-edge solutions."
      imageSrc="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop"
      buttonText="Explore IBM Solutions"
      features={[
        {
          icon: Server,
          title: "Enterprise Deployment",
          description: "Enterprise-grade deployment and configuration of IBM servers and storage.",
        },
        {
          icon: Cpu,
          title: "Cloud & AI Solutions",
          description: "Comprehensive support for IBM cloud, AI, and analytics solutions.",
        },
        {
          icon: ShieldCheck,
          title: "End-to-End Maintenance",
          description: "End-to-end maintenance, upgrades, and system performance optimization.",
        },
      ]}
    />
  );
}

