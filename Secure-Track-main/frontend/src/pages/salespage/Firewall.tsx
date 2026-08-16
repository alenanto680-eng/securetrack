"use client";

import React from "react";
import SalesPageTemplate from "./SalesPageTemplate";
import { Shield, Lock, Activity, RefreshCw, Key } from "lucide-react";

export default function Firewall() {
  return (
    <SalesPageTemplate
      titlePrefix="Expert Care for the"
      brandName="Firewall"
      titleSuffix=""
      brandColor="text-[#1788A9]"
      description="At Secure Track, we provide a comprehensive range of firewall products to safeguard your network from cyber threats, unauthorized access, and data breaches. Our firewall solutions are designed to provide robust protection for both small businesses and large enterprises."
      imageSrc="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop"
      buttonText="Explore Firewall Solutions"
      features={[
        {
          icon: Shield,
          title: "Firewall Deployment",
          description: "Deployment and configuration of leading firewall brands like Fortinet, SonicWall, Sophos, and Palo Alto.",
        },
        {
          icon: Lock,
          title: "Threat Prevention",
          description: "Advanced threat prevention including intrusion detection and malware filtering.",
        },
        {
          icon: Activity,
          title: "24/7 Security & Maintenance",
          description: "Continuous monitoring, regular firmware updates, security patches, and policy optimization.",
        },
        {
          icon: Key,
          title: "Secure Connectivity",
          description: "Custom VPN setup and remote access configuration for secure connectivity.",
        },
      ]}
    />
  );
}

