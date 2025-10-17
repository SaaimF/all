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

export const metadata = {
  title: "2D & 3D Animation Services | Explainer Videos",
  description: "Bring your ideas to life with dynamic 2D and 3D animation. We create captivating explainer videos and motion graphics that communicate complex concepts and enhance your brand's story.",
};
const MotionDesignPage = () => {
  return (
    <div>
      <HeroSection
        title="Immersive"
        title2="Design"
        highlight1="2D"
        highlight2="3D"
        description="Have you invented a great product or concept but feel your text and flat images will not do them justice? 
                      If you don't look visually engaging, people will scroll by your ad. You lose their interest, you lose the sale. 
                      This is what we create! Amazing 2D and 3D design that brings life to your ideas. Consider being able to show an ideal, photo-realistic representation of your product, without having to develop it. That is what our 2D and 3D design services do
                      "
        ctaText="Let’s create something special!  "
        ctaLink="#"
        backgroundGif="/images/globe_anim.png"
        floatingImage={<ImageSequencePlayer imagePath={"/sequence/2D_3D"} padLength={4} totalFrames={250} frameRate={30} filenamePrefix="" reverseLoop={true}/>}
      />
      <UnderHero
        title="Why Choose Our"
        highlight="Design Team"
        description="We are much more than artists, we are your creative partner. Our design team will create a visual story to the ideas you have that induce a response, and a, WOW!  "
        features={[
          "We will create a custom 2D or 3D figure or model specific to your industry whether it is gaming, architecture or marketing.",
          "We will get you from your first sketch to your product choice with simple updates and helpful guidance. You will be part of every step!",
        ]}
      />

      <ServiceBenefitsSection
        heading="Visual Impact"
        paragraphs={[
          `A quality visual sells your brand as professional and trustworthy. We will execute everything thoughtfully to drive your engagements and show your products off.`,

          `It’s like the difference between a doodle and a sculpture, that’s the item power of  2D vs 3D.  We’ll create a combination of both together to bring your ideas off the screen and to life.`,
        ]}
        cards={[
          {
            isTextCard: true,
            title: "Next Level Presentation",
            description:
              "Make stale ideas into compelling and related experiences for everyone to understand.",
          },
          {
            image: "/images/web-1.png", // Replace with a relevant render/concept illustration
          },
          {
            image: "/images/web-2.png", // Show use in animation/games/product
          },
          {
            isTextCard: true,
            title: "Cross Use Functionality",
            description:
              "Your jaw-dropping visuals will be useful and apply anywhere; your website for social media ads, or video games!",
          },
        ]}
      />

      <ServiceBenefits
        heading="Turning Concepts Into Reality"
        paragraphs={[
          `We take you from the "What if" to "Here it is!" Our only focus is making the impossible in 2D or 3D design services look real. Whether it is a game character to a prototype for your new gadget we create depth, clarity, and remarkable detail to make the design stick!`,
        ]}
        imageSrc="/images/2d3d-visual.png"
      />

      <BookAnAppointment
        heading="The Advantage of Graphics"
        description="Visuals make difficult ideas instantly understood. Animated explainer videos or virtual tours of a building, our designs help make your message stick and your brand memorable."
        rightSideImage="/images/2d3d-impact-visual.png"
        buttonText=""
      />

      <MarketingReviewsSection
        title="Design Power"
        description="2D and 3D design increases clarity, builds immersion, and enhances storytelling. It’s ideal for marketing, eLearning, virtual walkthroughs, product prototyping, and much more, amplifying both message and visual appeal."
        imageSrc="/images/2d3d-power-visual.png" // Replace with a relevant 2D/3D motion image
        isInvert={false}
        row="flex-row"
        points={[
          {
            heading: "Product Visualizations",
            paragraph:
              "Express your product with photorealistic renders that have customers wanting to buy, before it even hits the shelf!",
          },
          {
            heading: "MMotion Graphics",
            paragraph:
              "Shoot your story visually with cool 2D vs 3D animation, customers love watching and sharing. It's the best way to build emotional connection.",
          },
        ]}
      />

      <WhatSetsUsApartSection
        heading="What Sets Us Apart"
        subheading="Mix of creativity, engineering, and storytelling to produce designs that capture interest and communicate intent."
        items={[
          {
            id: 1,
            label: "Concept-to-Render Pipeline",
            title: "Concept-to-Render Pipeline",
            description:
              "We do it all, from the first doodle to the finished image. That gives you a smooth, stress-free experience, and a finished product you will love.",
            image: "/images/concept-to-render.png", // Replace with actual image path
          },
          {
            id: 2,
            label: "Real-Time Ready Models",
            title: "Real-Time Ready Models",
            description:
              "Yes, our 3D assets are more than pretty pictures. They are designed to work real-time in video games, AR, and VR. Ready to go!",
            image: "/images/real-time-models.png",
          },
          {
            id: 3,
            label: "Cinematic Visual Quality",
            title: "Cinematic Visual Quality",
            description:
              "We use expert lighting and textures to create our renders that look so real, you will think you can reach out and touch them. Your products will look worthy of being in a film.",
            image: "/images/cinematic-visuals.png",
          },
          {
            id: 4,
            label: "Cooperation Across Disciplines",
            title: "Cooperation Across Disciplines",
            description:
              "Really, there are no restrictions on our artists, as long as our entire team assists you in producing such amazing visuals that reflect your business objectives and technical needs.",
            image: "/images/collab.png",
          },
          {
            id: 5,
            label: "Supported Design Frameworks",
            title: "Supported Design Frameworks",
            description:
              "Our specialty is designing for expansion. If you need additional design work afterward, that's no problem. All of our designs are supportive and expandable.",
            image: "/images/scalable-systems.png",
          },
        ]}
      />

      <ServicesTechSection />
      <OurPortfolio />
      <CarSceneWrapper/>
      <ReviewsCarousel />
      {/*<Planspricing /> */}
      <FAQ category="2D & 3D Design" />
      <BookAnAppointment />
    </div>
  );
};

export default MotionDesignPage;
