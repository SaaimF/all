import OurPortfolio from "@/components/Home/OurPortfolio";
import ReviewsSection from "@/components/Home/ReviewsSection";
import BookAnAppointment from "@/components/Services/BookAnAppointment";
import HeroSection from "@/components/common/HeroSection";
import ServiceBenefitsSection from "@/components/Services/ServiceBenefitsSection";
import ServicesTechSection from "@/components/Services/ServicesTechSection";
import UnderHero from "@/components/Services/UnderHero";
import Image from "next/image";
import WhatSetsUsApartSection from "@/components/Services/WorkingRoomsSection";
import FAQ from "@/components/Home/FAQ";
import PlansPricing from "@/components/Home/PlansPricing";
import { StickyServiceDrawer } from "../Components/StickyServiceDrawer";
import OurProcess from "@/components/Home/OurProcess";
import CarSceneWrapper from "@/components/Home/CarSceneWrapper";
import ImageSequencePlayer from "@/components/common/ImageSequencePlayer";
import ReviewsCarousel from "@/components/Home/ReviewsSection";

const features = [
  {
    id: 1,
    label: "Custom Development",
    title: "Custom Development",
    description:
      "Your business is like no other; it is crucial that your site is too. We exclusively build to your brand objectives and create impressive programming, systems and capabilities that will set you apart from your online competition.",
    image: "/01_custom.png",
  },
  {
    id: 2,
    label: "Mobile Design",
    title: "Mobile Design",
    description:
      "Because of increased phone searches your website has to look good and work well on every screen size. We custom build your site to be fully responsive to size variations, allowing for an exemplary experience on all devices.",
    image: "/02_mobile.png",
  },
  {
    id: 3,
    label: "SEO-Ready Build",
    title: "SEO-Ready Build",
    description:
      "We begin coding in the SEO language so your site is able to maximize exposure, authority and trust.",
    image: "/03_seo.png",
  },
  {
    id: 4,
    label: "Scalable Framework",
    title: "Scalable Framework",
    description:
      "Our websites are built on a solid framework that will grow right alongside your business and can easily support more customers and content anytime you need it.",
    image: "/04_scalable.png",
  },
  {
    id: 5,
    label: "Ongoing Support",
    title: "Ongoing Support",
    description:
      "We don't just launch and leave you. We offer ongoing support and help you to keep your website as an effective and reliable tool for your business.",
    image: "/05_support.png",
  },
];
export const metadata = {
  title: "Website Development Services | Quantum Cubix Agency",
  description: "We build custom, responsive websites that enhance your online presence. From stunning designs to robust functionality, we create scalable web solutions to drive your business growth.",
};
export default function Home() {
  return (
    <div>
      <HeroSection
        title="Web"
        highlight1="Development"
        // highlight2="Solutions"
        title2={"Services"}
        description="Is your website slow, complicated, or simply not bringing in new customers? we can help! Quantum Cubix is a leading web development company, with a simple mission: we build outstanding websites that help your business grow. 
We have expert web developers that build fast, elegant and user-friendly websites.
"
        ctaText="GET STARTED"
        ctaLink="/contact"
        floatingImage={<ImageSequencePlayer imagePath={"/sequence/Web_Dev"} padLength={4} totalFrames={120} frameRate={30} filenamePrefix="Screens" reverseLoop/>}
        backgroundGif={"/images/globe_anim.png"}
      />
      <UnderHero
        title="Why Choose"
        highlight="Us"
        description="We don’t just build a website, we build your website. Expert developers work with you to provide:"
        features={[
          `Custom web solution around your brand and your goals.Ensure that your visitors can take action: whether that's "buy now", "sign-up" or "learn more".`,
          "We do it all, from the pretty pages everyone sees to the powerful engine running in the back!",
        ]}
      />
      <ServiceBenefitsSection
        heading="A Website That Evolves With You"
        paragraphs={[
          `Is your sleek website slow or crashes? 
          The fact is we create websites that are fast, smooth, and have pleasant experiences for every user and visitor. 
          There will be a design that will evenly distribute to any size mobile device, and most importantly, the experience will help guide people towards becoming a customer. 
          Whether a simple business site or complex web application or an online store, we build for reliability, security, and future growth. 
          We create effective web solutions to help your business grow and succeed.`,
        ]}
        cards={[
          {
            isTextCard: true,
            title: "Functional Testing",
            description:
              "We test every single button, link and feature of your site, ensuring each visitor is experiencing your site exactly as intended.",
          },
          {
            image: "/images/web-1.png",
          },
          {
            image: "/images/web-2.png",
          },
          {
            isTextCard: true,
            title: "Performance and Security Testing",
            description:
              "We thoroughly review the site performance, the speed, the security protocols and the responsiveness to ensure your business continues to function smoothly and have secure experiences.",
          },
        ]}
      />
      <WhatSetsUsApartSection
        heading="What Sets Us Apart"
        subheading="We combine strategic smarts with technology to craft websites that are not just fast, reliable and safe, but also built for your business to achieve real success."
        items={features}
      />
      <ServicesTechSection />
      <OurPortfolio />
      <CarSceneWrapper/>
      <ReviewsCarousel />
      {/*<Planspricing /> */}
      <FAQ category="Web Development"/>
      <BookAnAppointment />
    </div>
  );
}
