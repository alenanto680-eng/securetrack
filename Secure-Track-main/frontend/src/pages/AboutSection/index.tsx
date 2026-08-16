"use client";

import React from "react";
import WelcomeSection from "./WelcomeSection";
import MissionBannerSection from "./MissionBannerSection";
import QualityLeaderSection from "./QualityLeaderSection";
import OurApproachSection from "./OurApproachSection";

export default function AboutSection() {
  return (
    <div className="w-full bg-white min-h-[calc(100vh-72px)] pt-10 pb-32 md:pt-16 md:pb-44 font-sans relative overflow-hidden">
      {/* Section 1: Welcome to SECURE TRACK Solutions */}
      <WelcomeSection />

      {/* Section 2: Mission Statement & Counter Pill Bar */}
      <MissionBannerSection />

      {/* Section 3: We're a Recognized & Quality Leader */}
      <QualityLeaderSection />

      {/* Section 4: Our Approach - Smart Solutions. Tailored for You */}
      <OurApproachSection />
    </div>
  );
}
