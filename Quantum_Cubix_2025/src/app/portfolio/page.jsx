"use client";
import HeroSection from "@/components/common/HeroSection";
import CustomSection from "@/components/Portfolio/custom-section";
import OurPortfolio from "@/components/Portfolio/our-portfolio";
import React from "react";

export default function page() {
  return (
    <div className=" w-full ">
      <HeroSection
        title="Our"
        highlight1="Portfolio"
        highlight2=""
        description="At Quantum Cubix, we don’t just build digital products — we build success stories. From startups to global enterprises, businesses across the world have trusted us to turn their ideas into high-performing digital solutions. Explore real client stories and see how we’ve delivered on vision, on time, and on budget — always exceeding expectations.
"
        ctaText=""
        ctaLink=""
        backgroundGif={"/images/globe_anim.png"}
        floatingImageURL={"/images/portfolioSideImage.png"}
      />
      <OurPortfolio />
      <CustomSection />
    </div>
  );
}
