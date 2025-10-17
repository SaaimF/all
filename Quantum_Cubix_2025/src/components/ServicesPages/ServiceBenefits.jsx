"use client";

import Image from "next/image";
import React from "react";

const ServiceBenefits = ({
  heading = "Service Benefits",
  paragraphs = [],
  imageSrc = "/images/SB-Mobile.png",
  backgroundImage = "/images/ServiceB-bg.png",
}) => {
  return (
    <div className="w-full py-16 flex bg-secondary relative">
      {/* Background Image */}
      {backgroundImage && (
        <Image
          fill
          src={backgroundImage}
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
      )}

      <div className="container mx-auto justify-center items-center flex flex-col lg:flex-row w-full h-full relative z-10">
        {/* Left Side Image */}
        <div className="SB-left relative w-full lg:w-1/2 h-auto flex justify-center items-center">
          <Image
            src={imageSrc}
            alt="Service Image"
            width={500}
            height={500}
            className="object-cover md:w-2/3"
          />
        </div>

        {/* Right Side Content */}
        <div className="SB-right px-10 md:px-0 md:w-1/2 flex flex-col gap-5 mt-10 lg:mt-0">
          <h1 className="heading1_5 lg:!text-left font-tunnels !text-white">{heading}</h1>
          {paragraphs.map((para, idx) => (
            <p key={idx} className="text-base text-white/90 leading-relaxed text-justify">
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceBenefits;
