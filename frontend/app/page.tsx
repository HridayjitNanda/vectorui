import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import WhyVectorSection from "@/components/landing/WhyVectorSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import AIPanelSection from "@/components/landing/AIPanelSection";
import InvestorModeSection from "@/components/landing/InvestorModeSection";
import WhatYouReceiveSection from "@/components/landing/WhatYouReceiveSection";
import ComparisonSection from "@/components/landing/ComparisonSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="bg-[#FFF1D6] min-h-screen">
      <Navbar />
      <HeroSection />
      <WhyVectorSection />
      <HowItWorksSection />
      <AIPanelSection />
      <InvestorModeSection />
      <WhatYouReceiveSection />
      <ComparisonSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
