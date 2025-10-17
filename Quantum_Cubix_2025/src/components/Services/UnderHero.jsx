"use client";
import Image from "next/image";
import React from "react";

const UnderHero = ({
  subtitle,
  title = "Custom Software For",
  highlight = "Corporation Company",
  titleImage = "/images/group-person.png",
  titleImageAlt = "Group Person",
  description = "There is no one who loves pain itself, who seeks after it and wants to have it, simply because it is pain.",
  features = [
    "There is no one who loves pain itself",
    "There is no one who loves pain itself",
  ],
}) => {
  return (
    <section className="bg-secondary px-3 sm:px-5 md:px-8 lg:px-12 xl:px-20">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 py-10 sm:py-7 md:py-10 lg:py-14">
        {/* Left Content */}
        <div>
          {subtitle && (
            <h6 className="text-white text-sm sm:text-base md:text-lg mb-2 sm:mb-3">
              {subtitle}
            </h6>
          )}

          <h1 className="heading1 !text-left">
            {title}
            <br className="hidden sm:block" />
            <span className="text-white">{highlight}</span>
            <span className="hidden md:inline-block align-middle ml-2">
              <Image
                src={titleImage}
                alt={titleImageAlt}
                width={40}
                height={40}
                className="inline-block"
              />
            </span>
          </h1>
        </div>

        {/* Right Content */}
        <div>
          <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl text-justify">
            {description}
          </p>

          <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
            {features.map((text, i) => (
              <div className="flex items-start" key={i}>
                <Image
                  src="/images/check-mark.png"
                  alt="Check Mark"
                  width={16}
                  height={16}
                  className="mt-[6px] mr-2 sm:mr-3"
                />
                <h2 className="font-medium text-sm sm:text-base md:text-lg lg:text-xl text-white">
                  {text}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnderHero;
