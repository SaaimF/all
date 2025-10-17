import HeroSection from "@/components/common/HeroSection";
import ReviewList from "@/components/Reviews/ReviewList";
import ShareYourTestimonials from "@/components/Reviews/ShareYourTestimonials";
import BookAnAppointment from "@/components/Services/BookAnAppointment";
import React from "react";


export const metadata = {
  title: "Client Reviews | Quantum Cubix for Digital Solutions",
  description: "See what our clients are saying about us. Read our testimonials and success stories to discover how Quantum Cubix delivers exceptional results for businesses just like yours."
};
const page = () => {
  return (
    <div>
      <HeroSection
        title="Let’s"
        highlight1="Build"
        highlight2="Something"
        highlight3="Great"
        description="Ready to take your digital vision to the next level? Whether you need a custom app, enterprise solution, or strategic guidance. Quantum Cubix is here to help you move forward with confidence."
        backgroundGif={"/images/globe_anim.png"}
        floatingImageURL={"/images/reviews.png"}
      />
      <ReviewList />
      {/* <ShareYourTestimonials /> */}
      <BookAnAppointment />
    </div>
  );
};

export default page;
