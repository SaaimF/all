"use client"
import HeroSection from "@/components/Home/HeroSection/HeroSection";
import IconMarquee from "@/components/Home/IconMarquee/IconMarquee";
import Reviews from "@/components/Home/Reviews/Reviews";
import OurServices from "@/components/Home/Services/OurServices";
import AboutSection from "@/components/Home/About/about-section"
import OurJourney from "@/components/Home/Journey/OurJourney";
import Process from "@/components/Home/Process/Process";
import OurTechnologies from "@/components/Home/OurTechnologies/OurTechnologies";
import OurBlogs from "@/components/Home/OurBlogs/OurBlogs";
export default function Home() {
  return (
    < >
      <div>
        <HeroSection />
        <IconMarquee />
        <OurServices />
        <OurBlogs />
        <AboutSection />
        <Reviews />
        <OurJourney />
        <Process />
        <OurTechnologies />
      </div>

    </>
  );
}
