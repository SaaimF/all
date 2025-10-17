import HeroSection from "@/components/common/HeroSection";
import FAQ from "@/components/Home/FAQ";
import OurPortfolio from "@/components/Home/OurPortfolio";
import OurProcess from "@/components/Home/OurProcess";
import PlansPricing from "@/components/Home/PlansPricing";
import ReviewsSection from "@/components/Home/ReviewsSection";
import BookAnAppointment from "@/components/Services/BookAnAppointment";
import ServiceBenefitsSection from "@/components/Services/ServiceBenefitsSection";
import ServicesTechSection from "@/components/Services/ServicesTechSection";
import UnderHero from "@/components/Services/UnderHero";
import WhatSetsUsApartSection from "@/components/Services/WorkingRoomsSection";
import QITimeSlider from "@/components/ServicesPages/QITimeSlider";
import QualityInsurance from "@/components/ServicesPages/QuailtyInsurance";
import Image from "next/image";
import React from "react";
import { StickyServiceDrawer } from "../Components/StickyServiceDrawer";
import CarSceneWrapper from "@/components/Home/CarSceneWrapper";
import ImageSequencePlayer from "@/components/common/ImageSequencePlayer";
import ReviewsCarousel from "@/components/Home/ReviewsSection";


export const metadata = {
  title: "Quality Assurance & Testing Services | Quantum Cubix",
  description: "Ensure your website and apps are flawless. Our rigorous Quality Assurance services meticulously test for bugs, functionality, and security, guaranteeing a reliable product launch.",
};

const features = [
  {
    id: 1,
    label: "Comprehensive Testing",
    title: "Comprehensive Testing",
    description:
      "We test everywhere! Phones, laptops, any browser—whatever it takes to ensure your app functions flawlessly for each user and in each context.",
    image: "/01_coverage.png",
  },
  {
    id: 2,
    label: "Automation Expertise",
    title: "Automation Expertise",
    description:
      "Our QA testing experts utilize smart robots (tools like Selenium) to run tests at lightning speed. This enables us to test more often, and report back to you in timely assurance.",
    image: "/02_automation.png",
  },
  {
    id: 3,
    label: "Risk-Based Approach",
    title: "Risk-Based Approach",
    description:
      "We know where to begin our search. We prioritize aspects of your app to accurately identify pain points quickly so that you do not end up with a headache down the line.",
    image: "/03_risk.png",
  },
  {
    id: 4,
    label: "Agile & DevOps Integration",
    title: "Agile & DevOps Integration",
    description:
      "We integrate directly with your team! We work right into your development pipeline, providing you real-time feedback and with the ability to put new features in the hands of your users quickly and securely.",
    image: "/04_devops (2).png",
  },
  {
    id: 5,
    label: "Quality After Launch",
    title: "Quality After Launch",
    description:
      "Once your app is launched, we're just getting started. We'll continue monitoring your app so that you can keep building and improving it with as few bugs and as much performance as possible.",
    image: "/05_postlaunch.jpg",
  },
];

const page = () => {
  return (
    <div>
      <HeroSection
        title="Professional"
        title2="Quality Assurance"
        highlight1="Testing"
        highlight2="Services"
        description="Does your website or app crash, freeze, for your users? That is a bug, and bugs drive customers away. But imagine if you can launch your software, with confidence and it works perfectly every time. Our QA testing services are the solutions. We help make your app smooth, quick, and secure on any device. Launch with confidence, with an exceptional experience that your users will come back."
        ctaText="GET STARTED"
        ctaLink="/contact"
        floatingImage={<ImageSequencePlayer imagePath={"/sequence/Quailty_Insurance"} padLength={4} totalFrames={110} frameRate={30} filenamePrefix="" reverseLoop={true}/>}
        backgroundGif="/images/globe_anim.png"
      />
      <UnderHero
        title="Why Choose Our Group"
        highlight="of QA Experts?"
        description="We add quality. We check for bugs in transit, and not just upon completion. This way your organization saves time, money and hassle, and protects your organisation's good reputation."
        features={[
          "Our quality assurance experts do manual checks",
          "Rigorous automation to guarantee your success.",
        ]}
      />
      <QITimeSlider />
      <QualityInsurance />
      <WhatSetsUsApartSection
        heading="What Makes Us Unique"
        subheading="We don't only discover bugs. We establish trust. Your digital product will be tested, secure, and prepared to impress users from day one ."
        items={features}
      />
      <ServicesTechSection />
      {/* <OurPortfolio /> */}
      <ServiceBenefitsSection
        heading="Ensuring Quality (Build To Production)"
        paragraphs={[
          `No matter the platform or device, and no matter the user scenario, we make sure that your software works flawlessly. Our team of QA consultants and analysts do this through a mix of manual and automated testing, helping to identify bugs, and performance issues. We ensure that your users have the best possible experience. From functional correctness to performance and security, we ensure you can launch with assurance that your users will enjoy an experience with your software that they come to trust.`,
        ]}
        cards={[
          {
            isTextCard: true,
            title: "Functional Testing",
            description:
              "We test every feature against the requirements to validate acceptance criteria for real-world scenarios so that you can release software without critical defects.",
          },
          {
            image: "/images/web-1.png",
          },
          {
            image: "/images/web-2.png",
          },
          {
            isTextCard: true,
            title: "Performance & Security Testing",
            description:
              "We identify performance and security weaknesses (vulnerabilities) through reviews and testing under load, through scans or compliance testing.",
          },
        ]}
      />
      <CarSceneWrapper/> {" "}
      <ReviewsCarousel />
      {/*<Planspricing /> */}
      <FAQ category="Quality Assurance" />
      <BookAnAppointment />
    </div>
  );
};

export default page;
