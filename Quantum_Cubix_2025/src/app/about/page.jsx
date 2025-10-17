import AboutDetail from "@/components/About/AboutDetail";
import OurCoreValues from "@/components/About/OurCoreValues";
import StatsSection from "@/components/About/StatsSection";
import BookAnAppointment from "@/components/Services/BookAnAppointment";
import HeroSection from "@/components/common/HeroSection";
import React from "react";


export const metadata = {
  title: "About Quantum Cubix: Your Trusted Digital Growth Partner",
  description: "Learn about Quantum Cubix, your trusted digital partner. We're a team of experts committed to building lasting partnerships and driving client success.",
};

const AboutPage = () => {
  return (
    <div>
      <HeroSection
        title="About"
        highlight1="Quantum Cubix"
        highlight2=""
        description="At QuantumCubix, we design scalable quantum computing solutions that drive enterprise-grade breakthroughs. Our team of experts merges scientific rigor with practical deployment, empowering industries, from finance to logistics, to overcome complex challenges and accelerate digital transformation.  "
        ctaText="GET STARTED"
        ctaLink="/contact"
        backgroundGif={"/images/globe_anim.png"}
        floatingImageURL={"/images/about-main-img.png"}
      />
      <AboutDetail />
      <OurCoreValues />
      <StatsSection />
      <BookAnAppointment description="Let’s explore how Quantum Cubix can turn your ideas into innovative, high-performing digital solutions."/>
    </div>
  );
};

export default AboutPage;
