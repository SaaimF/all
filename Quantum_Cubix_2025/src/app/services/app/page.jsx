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
import ServiceSlider from "@/components/ServicesPages/ServiceSlider";
import Image from "next/image";
import React from "react";
import CarSceneWrapper from "@/components/Home/CarSceneWrapper";
import ImageSequencePlayer from "@/components/common/ImageSequencePlayer";
import ReviewsCarousel from "@/components/Home/ReviewsSection";

export const metadata = {
  title: "Custom App Development | Mobile Apps for iOS & Android",
  description:
    "Transform your ideas into powerful mobile applications. We design and develop custom iOS and Android apps that deliver a seamless user experience",
};
const features = [
  {
    id: 1,
    label: "Custom App Creation",
    title: "Custom App Creation",
    description:
      "You have a specialized business, so you need a specialized app! All of our apps are created with unique, customized processes; we don't use boring templates! Our mobile process is designed uniquely for you, ensuring it embodies your brand and fulfills your customers' needs.",
    image: "/01_custom_app.png",
  },
  {
    id: 2,
    label: "Cross‑Platform Savage",
    title: "Cross‑Platform Savage",
    description:
      "Need one app that works for iPhone and Android? Our mobile app development team uses cross-platform tools such as React Native that allow us to build one app that works on both to ensure you save time and money while all users are having an awesome experience.",
    image: "/02_cross_platform.png",
  },
  {
    id: 3,
    label: "App Store Optimization",
    title: "App Store Optimization",
    description:
      "What if no one can find your amazing app? no problem! Our experts will polish up your app's title, pictures, and copy to optimize your app, so potential users can find it and download it. We will make sure that app has a chance to get found and downloaded in the app store and/or Google Play.",
    image: "/03_aso.png",
  },
  {
    id: 4,
    label: "Reliable, Scalable Backend",
    title: "Reliable, Scalable Backend",
    description:
      "The backend is the powerful brain of your app. We build it as a fortress - super secure and strong - capable of handling millions of users and keeping their data safe while interacting easily with whatever other tools you use.",
    image: "/04_backend.png",
  },
  {
    id: 5,
    label: "Maintenance & Support",
    title: "Maintenance & Support",
    description:
      "Our work doesn't stop at the launch of your app! We are your partners in fixing bugs, adding new features or functionality, and keeping your app current. Think of us as your tech partners for mobile app development.",
    image: "/05_support_app.png",
  },
];

const page = () => {
  return (
    <div>
      <HeroSection
        // title="Mobile"
        title2="App Development"
        highlight1="Mobile"
        // highlight2="Solutions"
        description="Want to grow your Brand with a mobile application? We’ll create it for you! We make fantastic mobile applications for iOS, Android, and everything in between! Think of us as your expert developers, and we will create a fast, fun, and useful app that will grow your business."
        ctaText="LET'S GO"
        ctaLink="/contact"
        backgroundGif="/images/globe_anim.png"
        floatingImage={
          <ImageSequencePlayer
            imagePath={"/sequence/App_Dev"}
            padLength={4}
            totalFrames={140}
            frameRate={30}
            filenamePrefix=""
            reverseLoop={true}
          />
        }
      />
      <UnderHero
        title="Why Choose "
        highlight="Us?"
        description="Building an application is harder than it looks. How do you know that people will love using it? That's what we do best! "
        features={[
          "Our focus is to make applications easy to use and enjoyable.",
          "We use the best tools to develop an application that not only works ",
        ]}
      />
      <ServiceBenefitsSection
        heading="Crafting Applications That Users Love"
        paragraphs={[
          `An amazing application is not just useful but sticky! We design the applications to be so intuitive and fast, users come back to use it. We add enjoyable features like notifications and rewards to get and keep your application on their minds. Happy customers lead to your success! No matter if your project is for native mobile app development or cross-platform development, we utilize smart technology to ensure your app is secure, polished visually and has smooth functionality for everyone.`,
        ]}
        cards={[
          {
            isTextCard: true,
            title: "Performance You Can Count On",
            description:
              "No lag, no crashes, just a smooth and fast experience.",
          },
          {
            image: "/images/web-1.png", // Update with relevant web UI image
          },
          {
            image: "/images/web-2.png", // Update with relevant web UX image
          },
          {
            isTextCard: true,
            title: "Conversion-Centric Experience",
            description:
              "An app so good that users cannot wait to download it.",
          },
        ]}
      />
      <WhatSetsUsApartSection
        heading="What Makes Us Different"
        subheading="We do more than just build apps, we build solutions and ensure you win"
        items={features}
      />{" "}
      <ServicesTechSection />
      <OurPortfolio />
      <ServiceBenefits
        heading="From Forgotten to Favourite"
        paragraphs={[
          `Often an application is downloaded, but rarely used again. Your business is lost when you lay it in a device.
We develop applications for people to lead to a relationship with in order to use it every day.  The secret? Incredible simplicity and rewards.
Imagine friendly order updates, member rewards and fun alerts about some new deal. it takes an app that was to be a one time download, to a relationship you can count on to use. You have created a user friendly tool that they will and can depend on to keep your brand prominently on their devices. This is not just an app; this is your superior employee for customer loyalty.
`,
          `We use power tools like react native and flutter, build your app effortlessly making it impossible to tell your app isn't running perfectly on your device, slow or insecure in any way.`,
        ]}
        imageSrc="/images/SB-Mobile.png"
        backgroundImage="/images/ServiceB-bg.png"
      />
      <ServiceSlider />
      <MarketingReviewsSection
        title="Profit-Boosting App!"
        description="What happens when your app is great? People start talking! Good reviews equal downloads and more downloads equal sales, and sales grow your business. Our team of mobile app developers builds fast, user-friendly apps that people are happy to recommend."
        imageSrc="/images/app-service-2.png"
        isInvert={false}
        points={[
          {
            heading: "Easy To Use Optimization",
            paragraph:
              "We design your app to be so simple and fun to use that people won’t want to put it down; happy users are the ones who stay, shop, and tell their friends about your app.",
          },
          {
            heading: "High Performance Architecture",
            paragraph:
              "We build your app on a solid architecture ready for thousands of users, without slowing down. This means your clients have a dependable experience, even as your business grows.",
          },
        ]}
      />
      <CarSceneWrapper />
      <ReviewsCarousel />
      {/*<Planspricing /> */}
      <FAQ category="App Development" />
      <BookAnAppointment />
    </div>
  );
};

export default page;
