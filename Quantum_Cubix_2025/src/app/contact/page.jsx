import ContactUs from "@/components/ContactUS/ContactUs";
import BookAnAppointment from "@/components/Services/BookAnAppointment";
import HeroSection from "@/components/common/HeroSection";
import React from "react";

export const metadata = {
  title: "Contact Us Today | Quantum Cubix for Digital Solutions",
  description: "Ready to start your project? Contact the Quantum Cubix team today to discuss your digital needs. Get a free consultation for our web, app, and marketing services.",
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
        floatingImageURL={"/images/contacts-hero.png"}
        isBlack
        position="bottom"
      />
      <ContactUs />
    </div>
  );
};

export default page;
