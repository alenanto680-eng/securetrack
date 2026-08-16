import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import OurPartnersSection from "@/components/OurPartnersSection";
import SupportedDevicesSection from "@/components/SupportedDevicesSection";
import ServicesSupportBanner from "@/components/ServicesSupportBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <OurPartnersSection />
      <SupportedDevicesSection />
      <ServicesSupportBanner />
      <Footer />
    </main>
  );
}
