import AboutSection from "@/components/Home/AboutSection";
import ContactUsSection from "@/components/Home/ContactSection";
import HeroSection from "@/components/Home/HeroSection";
import OurPortfolio from "@/components/Home/OurPortfolio";
import OurServices from "@/components/Home/OurServices";
import ReviewsSection from "@/components/Home/ReviewsSection";
import TechnologiesSection from "@/components/Home/TechnologiesSection";
import VideoTestimonialSection from "@/components/Home/VideoTestimonialSection";
import OurProcess from "@/components/Home/OurProcess";
import OurProcessMobile from "@/components/Home/OurProcessMobile";
import CarSceneWrapper from "@/components/Home/CarSceneWrapper";
import ReviewsCarousel from "@/components/Reviews/ReviewsCarousel";

export default function Home() {
  
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TechnologiesSection />
      <CarSceneWrapper/>
      <OurPortfolio />    
      <ReviewsCarousel />
      <OurServices />
      <ContactUsSection />
    </>
  );
}
