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
    label: "Strategic Campaign Planning",
    title: "Strategic Campaign Planning",
    description:
      "We design a straightforward, action-purpose marketing plan. Every ad, post, and email has an objective to achieve—to take you actual results.",
    image: "/01_strategic_campaign.jpg",
  },
  {
    id: 2,
    label: "Full-Funnel Execution",
    title: "Full-Funnel Execution",
    description:
      "We guide you on every step of the way—from getting someone to know you, to converting them into a customer, and getting them back repeatedly!",
    image: "/02_funnel_execution.png",
  },
  {
    id: 3,
    label: "Real-Time Optimization",
    title: "Real-Time Optimization",
    description:
      "We're constantly keeping an eye on your campaigns, 24/7, and optimizing for maximum performance. So you get extra profit while throwing dollars away on non-performing ads.",
    image: "/03_real_time_optimization.png",
  },
  {
    id: 4,
    label: "Industry-Specific Expertise",
    title: "Industry-Specific Expertise",
    description:
      "We get your industry. Tech, retail, or healthcare – we communicate the language of your customers.",
    image: "/04_industry_expertise.png",
  },
  {
    id: 5,
    label: "Transparent Reporting",
    title: "Transparent Reporting",
    description:
      "No mysterious reports! You get clear-cut updates and real advice from an employee dedicated to your long-term growth.",
    image: "/05_reporting.png",
  },
];
export const metadata = {
  title: "Digital Marketing & SEO Services | Quantum Cubix",
  description: "Boost your brand's visibility with our strategic digital marketing. We specialize in SEO, online branding, and paid advertising to drive traffic and measurable ROI for your business.",
};

const page = () => {
  return (
    <>
      <HeroSection
        title="Digital"
        highlight1="Marketing Solutions"
        description="Imagine your phone never ringing and your website empty. Spooky, right? But what if you could bring tons of visitors, turn them into happy customers. That's what our digital marketing solutions do!
        We use clever strategies backed by data to identify your perfect customer, and get them to buy. Whether it's because Google followed up with them after they clicked (SEO), from an advertis
        online PPC, in any scenario, we deliver real, demonstrative results
        "
        ctaText="Get Started Today!"
        ctaLink="/contact"
        backgroundGif="/images/globe_anim.png"
        floatingImage={<ImageSequencePlayer imagePath={"/sequence/Digital_Marketing"} padLength={4} totalFrames={150} frameRate={30} filenamePrefix="Digital_Marketing" reverseLoop={true}/>}
      />

      <UnderHero
        title="Why Work with Our"
        highlight="Marketing Experts?"
        description="It is difficult to be visible, in an online marketing atmosphere of infinite competition. 
        The content you put forth disappears into the endless social media universe? 
        That’s where our team comes in! We don't just post; we build campaigns that actually do the job to get your brand notorious, drive traffic, and create super fans."
        features={[
          "Omnichannel strategies designed specifically for your brand objectives",
          "Results-driven campaigns backed with real-time feedback",
        ]}
      />
      <MarketingReviewsSection
        title="Marketing That Works"
        description="We develop digital marketing strategies that effectively super-charge your brand. We challenge boundaries, think outside the box, and provide seamless campaigns that amplify reach, boost conversion, and drive and maintain engagement in the long term."
        imageSrc="/images/marketing-service.png"
        isInvert={true}
        row={"flex-row"}
        points={[
          {
            heading: "Data-Driven Performance",
            paragraph:
              `Trying to make assumptions on what people want?
              We put the guessing to rest! Our digital marketing experts analyze exactly what people search for. That way, we craft campaigns that attract people who are ready to purchase, giving you the highest return on investment (ROI) and lowest expense. `,
          },
          {
            heading: "Omnichannel Strategy Execution",
            paragraph:
              "Your customers spend time in many places: Google, Facebook, email, Instagram. We bring all those places together! Through SEO and paid search, email and social media marketing, we create a path that builds trust, leads nurture, and converts visitors to repeat, loyal customers. All of our efforts are designed to scale with you.",
          },
        ]}
      />
      <BookAnAppointment
        heading="How Digital Marketing Efficiently Enables Growth"
        description={`Digital marketing is your way of shouting out to the world - it enables you to reach your target audiences at the right time and without spending your last dollar. Digital marketing presents your message, helps in trust establishment, and converts "clickers" into one of your community members. With the best of SEO, social media platforms, paid ads, and your email mailbox, digital marketing allows for instant feedback, tracking behavior, and staying ahead of your competitors in no time.`}
        buttonText=""
        color="bg-secondary"
        rightSideImage="/images/marketing-growth-visual.png"
      />
      <MarketingReviewsSection
        title="Google Ads or Social Media Marketing"
        description="Both are fantastic and do different jobs, so let's say this:"
        imageSrc="/images/google-vs-smm.png"
        isInvert={false}
        row="flex-row-reverse"
        points={[
          {
            heading: "Google Ads",
            paragraph:
              `It is for those who are already in buying mode. It's like you have your shop in front of a person who has just entered "best pizza near me" on Google. It's the greatest way to get sales or leads right away.`,
          },
          {
            heading: "Social Media Marketing",
            paragraph:
              "It is for acquiring friends *before* They even want to make a purchase. It's similar to bringing fun pizza-making videos to foodies. It gets them noticed and committed, so they think of you first when they get hungry later on.Together they form an unbeatable team for your company!",
          },
        ]}
      />
      <WhatSetsUsApartSection
        heading="What Makes Us Unique"
        subheading="We don't just run campaigns; we create complete digital ecosystems that engage, adapt to your business, and change with time."
        items={features}
      />
      <ServicesTechSection />
      {/* <OurPortfolio /> */}
      <ServiceBenefitsSection
        heading="Measurable Marketing Impact"
        paragraphs={[
          `We are an internet marketing agency that creates campaigns with the goal of conversion. Our data-backed strategies are the magic we implement to witness your message being put in the right person's ears, on the right time and the right channel.`,

          `From pay and SEO ads to social and email, each step links directly to your goals. Our goal is driving ROI, fan-for-life creation, and customer acquisition scaling.`,
        ]}
        cards={[
          {
            isTextCard: true,
            title: "ROI-Driven Campaigns",
            description:
              "Marketing strategies focused on real business outcomes.",
          },
          {
            image: "/images/web-1.png", // Replace with a relevant render/concept illustration
          },
          {
            image: "/images/web-2.png", // Show use in animation/games/product
          },
          {
            isTextCard: true,
            title: "Omnichannel Optimization",
            description:
              "Seamless integration across SEO, ads, email, and social media.",
          },
        ]}
      />

        <CarSceneWrapper/>
      <ReviewsCarousel />
      {/*<Planspricing /> */}
      <FAQ category="Digital Marketing" />
      <BookAnAppointment />
    </>
  );
};

export default page;
