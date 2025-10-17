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
import MarketingReviewsSection from "@/components/ServicesPages/MarketingReviewsSection";
import ServiceBenefits from "@/components/ServicesPages/ServiceBenefits";
import Image from "next/image";
import React from "react";
import { StickyServiceDrawer } from "../Components/StickyServiceDrawer";
import CarSceneWrapper from "@/components/Home/CarSceneWrapper";
import ImageSequencePlayer from "@/components/common/ImageSequencePlayer";
import ReviewsCarousel from "@/components/Home/ReviewsSection";

const features = [
  {
    id: 1,
    label: "Brand-First Approach",
    title: "Brand-First Approach",
    description:
      "We always begin with your brand's heart and soul. That means whatever we design for you—from your logo to your Instagram posts—will feel like it's from the same great company, so you're easy to recognize and trust.",
    image: "/01_brand_first.png", // Replace with appropriate graphic design image
  },
  {
    id: 2,
    label: "Marketing-Driven Design",
    title: "Marketing-Driven Design",
    description:
      "Our designs aren't pretty just for the sake of being pretty—they're engineered to help you win! We design images that are meant to get you more leads, more sales, and more fans.",
    image: "/02_marketing_design.png",
  },
  {
    id: 3,
    label: "Cross-Platform Expertise",
    title: "Cross-Platform Expertise",
    description:
      "We ensure your graphics display beautifully anywhere—on a big desktop screen, phone, or on a printed flyer. You have one wonderful design that will work great anywhere.",
    image: "/03_cross_platform.png",
  },
  {
    id: 4,
    label: "Collaborative Process",
    title: "Collaborative Process",
    description:
      "You're included! We present to you our concepts and hear your input. In this way, the ultimate design is precisely what you desired and will truly communicate with your customers.",
    image: "/04_collaboration.png",
  },
  {
    id: 5,
    label: "QQuick Turnaround, No Compromise",
    title: "Quick Turnaround, No Compromise",
    description:
      "We understand you are busy. We deliver you fantastic, high-quality work really quickly, without ever compromising on quality. You receive great graphic design services in time.",
    image: "/05_fast_delivery.png",
  },
];

export const metadata = {
  title: "Graphic Design Services | Branding & Logo Design",
  description: "We create captivating visual content that tells your brand's story. From professional logo design to complete brand identity kits, our graphics leave a lasting impression.",
};


const page = () => {
  return (
    <>
      <HeroSection
        title="Creative"
        title2="Graphic Designing"
        highlight1="Brand-Driven"
        highlight2="Visuals"
        description="Having trouble making your brand stand out? We create amazing images and designs that make your brand stand out! On a phone screen or printed out on a flyer, From a fresh logo to all the social media graphics you need, We enable you to communicate with customers and have them click, call, and purchase."
        ctaText="START CREATING"
        ctaLink="#"
        backgroundGif="/images/globe_anim.png"
         floatingImage={<ImageSequencePlayer imagePath={"/sequence/Graphic"} padLength={4} totalFrames={171} frameRate={30} filenamePrefix="" reverseLoop={true}/>}
/>

      <UnderHero
        title="Why Choose Our"
        highlight="Design Team"
        description="We understand that amazing graphics design is not only about looking good —it's about delivering results. We blend fun concepts with intelligent planning to build things that people adore and drive your business forward."
        features={[
          "Brand-aligned images for web, social media, and print",
          "Custom UI elements, icons, illustrations, and marketing graphics",
        ]}
      />
      <ServiceBenefitsSection
        heading="Visual Impact"
        paragraphs={[
          `-Is your company name difficult to remember? 
            -Do your social media updates get lost in the sea of people around you?
            When your photos don't match or are uninteresting, people scroll right over.
            `,

          `This is where strong graphic & design kicks in! We assist you in appearing professional and consistent wherever you go. This makes individuals recall you, believe in you, and know what you're all about. We ensure your business leaves an incredible first impression that lasts.`,
        ]}
        cards={[
          {
            isTextCard: true,
            title: "Brand Identity",
            description: "Consistent visuals that generate trustworthiness and familiarity.",
          },
          {
            image: "/images/web-1.png", // Replace with relevant brand design image
          },
          {
            image: "/images/web-2.png", // Replace with image showing illustrations/UI/icons
          },
          {
            isTextCard: true,
            title: "Design with Purpose",
            description:
              "Each asset is designed to drive your marketing objectives.",
          },
        ]}
      />
      <ServiceBenefits
        heading="Creative Advantage"
        paragraphs={[
          `-Got a brilliant idea but can't present it in an awesome way?
            -A tricky website or a fuzzy logo can drive visitors away from your page. They may believe your product is poor quality, even if it is great!
              `,

          `Our Expert graphic designers bring your ideas to life as compelling images. We don't only make things look nice; we make them effective. We craft images that clearly say something, make people feel good about it, and make them act. We establish trust and enable you to win more customers.`,
        ]}
        imageSrc="/images/graphic-visuals.png"
      />
      <BookAnAppointment
        heading="Design Power"
        description="Strong graphic design is your business’s superpower. Whether it's a sales differentiator, telling your story, or making friends with your customers.  It is the ally you didn’t realize you needed that will help you sell more work and grow your business."
        buttonText="Explore Design Services"
        rightSideImage="/images/graphic-impact-visual.png" // Update this path if needed
      />
      <MarketingReviewsSection
        title="Visual Strategy"
        description="We employ graphic design as an effective means of communicating your message. Each color used, shape formed, and font selected is done with intention: to engage your audience and facilitate your business objectives. We ensure each image serves a purpose."
        imageSrc="/images/visual-strategy.png" // Replace with relevant graphic design visual
        isInvert={false}
        row="flex-row"
        points={[
          {
            heading: "Brand Collateral",
            paragraph:
              "We develop cohesive assets such as brochures, pitch decks, and flyers that represent your brand identity and generate recognition in digital and print platforms.",
          },
          {
            heading: "Digital Assets",
            paragraph:
              "Custom web visuals, ads, and social media content intended to drive engagement, improve user experience, and create consistent visual identity throughout channels.",
          },
        ]}
        className={"!pt-0"}
      />
      <WhatSetsUsApartSection
        heading="What Makes Us Different"
        subheading="We blend imagination, strategy, and accuracy to provide design that succeeds."
        items={features}
      />
      <ServicesTechSection />
      <OurPortfolio />
      <CarSceneWrapper/>
      <ReviewsCarousel />
      {/*<Planspricing /> */}
      <FAQ category="Graphic Design" />
      <BookAnAppointment />
    </>
  );
};

export default page;
