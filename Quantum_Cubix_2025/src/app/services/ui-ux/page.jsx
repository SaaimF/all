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
import Image from "next/image";
import React from "react";
import { StickyServiceDrawer } from "../Components/StickyServiceDrawer";
import ImageSequencePlayer from "@/components/common/ImageSequencePlayer";
import CarSceneWrapper from "@/components/Home/CarSceneWrapper";
import ReviewsCarousel from "@/components/Home/ReviewsSection";

const features = [
  {
    id: 1,
    label: "CUser first design process",
    title: "User first design process",
    description:
      "We start with gaining deep insight into your customers; this results in natural intuitive experiences that are mindless.",
    image: "/01_user_first.jpg", // Replace with a relevant UX image
  },
  {
    id: 2,
    label: "UX Research & Testing",
    title: "UX Research & Testing",
    description:
      "We validate each design concept with actual users to test that the final product is functional and most importantly, enjoyable to use.",
    image: "/02_ux_testing.jpg",
  },
  {
    id: 3,
    label: "Design Systems for Scaling",
    title: "Design Systems for Scaling",
    description:
      "Let us help you scale your design responding to your growing business so it is all still professional and consistent.",
    image: "/03_design_systems.png",
  },
  {
    id: 4,
    label: "Accessibility & Inclusion",
    title: "Accessibility & Inclusion",
    description:
      "We're committed to creating designs that are inclusive. Means more customers can utilize and benefit from your sites.",
    image: "/04_accessibility.jpg",
  },
  {
    id: 5,
    label: "Working Together with Developers",
    title: "Working Together with Developers",
    description:
      "We partner with developers closely to ensure the completed websites are in exact accordance with our designs for a seamless experience across platforms.",
    image: "/05_collaboration.jpg",
  },
];
export const metadata = {
  title: "UI/UX Design Services | User Experience & Interface",
  description:
    "Craft intuitive and engaging digital experiences. We design seamless user journeys and beautiful interfaces that enhance usability and turn your visitors into loyal customers.",
};
const page = () => {
  return (
    <div>
      <HeroSection
        title="User"
        title2="UI/UX"
        highlight1="Centric"
        highlight2="Design"
        description="Is your website hard to use? If users can't find what they are looking for, they leave your site, and you're losing business and opportunity to grow. Don’t worry, we can help. Our UI and UX design will simplify your site, and make it easy and fun for everyone to use. We will turn increasingly frustrated visitors into happy customers."
        ctaText="Let's begin your journey"
        ctaLink="/contact"
        backgroundGif="/images/globe_anim.png"
        floatingImage={
          <ImageSequencePlayer
            imagePath={"/sequence/Ui_Ux"}
            padLength={5}
            totalFrames={287}
            frameRate={30}
            filenamePrefix="UI_UX_Animation_"
          />
        }
        position="bottom"
      />
      <UnderHero
        title="Why Our"
        highlight="Team?"
        description="We're UI UX designers, bridging the gap between art and science. Products should be beautiful, be valuable and help grow your business."
        features={[
          "We build blueprints or wireframes to be able to design a really great experience for your customer.",
          "We build beautiful websites that perform flawlessly on any phone, tablet, or laptop.",
        ]}
      />
      <MarketingReviewsSection
        title="Design Smart"
        description="We believe design can be beautiful and smart. Our UX and UI design process enables the design of sites that take visitors smoothly from first visit to taking action."
        imageSrc="/images/DeliveryResult.png" // Replace with a relevant visual
        isInvert={true}
        row="flex-row-reverse"
        points={[
          {
            heading: "User-Centric",
            paragraph:
              "We design based on how people actually think, how they act and remove any source of confusion.",
          },
          {
            heading: "Conversion Focused",
            paragraph:
              "Every button and page is ultimately designed in a way to get the user to buy, sign up, or call you.",
          },
        ]}
      />
      <BookAnAppointment
        heading="How UI/UX Helps"
        description="It takes complicated problems and transforms them into delightful experiences for your users.
        Bring customers back again and again - A simple site keeps users around longer and brings them back more often.
        Get more sales - A simple path to purchase converts more people to a sale.
        Create a happy community - When users enjoy using your website, they become your biggest advocate."
        buttonText=""
        color="bg-secondary"
        rightSideImage="/images/uiux-journey.png" // replace with a relevant visual
      />
      <MarketingReviewsSection
        title="Wireframes vs. Prototypes"
        description="We plan ahead so you don't have to waste time or money. "
        imageSrc="/images/uiux-wireframe-prototype.png" // replace with a relevant image
        isInvert={false}
        backgroundImage="/images/Dotted.png"
        points={[
          {
            heading: "Wireframes",
            paragraph:
              "The basic blueprints of your website. They establish the layout so everyone is on the same page, before starting.",
          },
          {
            heading: "Prototypes",
            paragraph:
              "A clickable prototype of your site. You can test it and see the ride so it is seamless.",
          },
        ]}
        row={"flex-row-reverse"}
      />
      <WhatSetsUsApartSection
        heading="What makes us different"
        subheading="We don't just make screens — we make seamless paths to bring people closer to valuable products, information, and joy."
        items={features}
      />{" "}
      <ServicesTechSection />
      <OurPortfolio />
      <ServiceBenefitsSection
        heading="Designing Seamless User Experiences"
        paragraphs={[
          `We craft intuitive and visually stunning interfaces that guide users effortlessly through digital products. From mobile apps to complex web platforms, our UI/UX process is rooted in research, strategy, and a user-first mindset.

    Every pixel serves a purpose — driving clarity, usability, and emotional connection. Our mission: build products users love to interact with, across every screen.`,
        ]}
        cards={[
          {
            isTextCard: true,
            title: "User-Centered Wireframing",
            description:
              "We map out structure and flow early with wireframes that align stakeholders and establish a clear user journey before visual design begins.",
          },
          {
            image: "/images/web-1.png",
          },
          {
            image: "/images/web-2.png",
          },
          {
            isTextCard: true,
            title: "Interactive Prototypes",
            description:
              "We bring ideas to life with clickable prototypes that test navigation, flow, and usability—catching friction points before development.",
          },
        ]}
      />
      <CarSceneWrapper />
      <ReviewsCarousel /> {/*<Planspricing /> */}
      <FAQ category="UI/UX Design" />
      <BookAnAppointment />
    </div>
  );
};

export default page;
