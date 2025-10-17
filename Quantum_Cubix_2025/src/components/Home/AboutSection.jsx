import Image from "next/image";
import React from "react";
import Button from "../common/Button";
import Link from "next/link";

const AboutSection = () => {
  const keyPoints = ["Expertise", "Innovation", "Results", "Partnership", "Growth"];

  return (
    <section className="bg-black px-4 py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20 md:px-12">
      <div className="container mx-auto">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <h3 className="heading1 !text-secondary">
            About Us
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-10">
          {/* Video */}
          <div className="flex justify-center">
            <img
          
              className="rounded-lg w-full max-w-[18rem] sm:max-w-[24rem] md:max-w-[28rem] lg:max-w-[32rem] object-contain"
              src="/images/aboutsec.gif"
            />
          </div>

          {/* Content */}
          <div className="space-y-4 sm:space-y-5">
            {/* Title */}
            <div>
              <h2 className="text-white font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl leading-tight">
              Creative <span className="text-secondary">Digital </span> Solutions
            </h2>
            <p className="text-white text-xs sm:text-sm md:text-base leading-relaxed text-justify">
              We empower businesses with expert digital solutions — crafting stunning websites,
              intuitive apps, and strategic marketing campaigns. Our focus: growth-driven design,
              robust development, and measurable results.
            </p>
            </div>

           <div>
              <h2 className="text-white font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl leading-tight">
              Why Quantum Cubix?
            </h2>
            <p className="text-white text-xs sm:text-sm md:text-base leading-relaxed text-justify">
              Our mission is excellence, trust and results-driven thinking; we create high-performance, responsive custom websites and mobile apps for successful outcomes. We are client-focused and take pride in offering solutions with your outcomes in mind - your goals drive all our solutions we create for you. This positions us as the ideal partner for your digital development.
            </p>
            </div>

            {/* Button */}
            <div className="pt-2">
              <Link href="/about">
                <Button
                  text="START DOMINATING TODAY"
                  className="uppercase text-xs sm:text-sm px-4"
                  variant="secondary"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
