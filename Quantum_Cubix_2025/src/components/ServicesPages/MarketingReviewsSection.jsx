'use client';

import Image from 'next/image';
import React from 'react';

const MarketingReviewsSection = ({
  title = 'Reviews',
  description = 'Your default marketing description goes here...',
  imageSrc,
  backgroundImage = '/images/Dotted.png',
  isInvert = false,
  points,
  row = "flex-row-reverse",
  className
}) => {
  return (
    <section
      className={`py-12 px-4 md:px-10 ${isInvert ? 'bg-card text-white' : 'bg-white text-black '} ${className}`}
      style={{
        backgroundImage: `url(${isInvert ? "/images/marketingreview.png" : backgroundImage})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      <div className={`container mx-auto flex flex-col lg:${row} items-center lg:items-center gap-10 lg:gap-10 justify-center  `}>
        {/* Left Side Image */}
        <div className=" flex-1 relative flex justify-start items-start  max-w-fit">
          <Image
            src={imageSrc}
            alt="review"
            width={400}
            height={500}
            className="object-contain  "
          />
        </div>

        {/* Right Side Content */}
        <div className=" flex-1 flex justify-center items-start flex-col  max-w-2xl">
          <h3 className="heading1 !text-left !text-secondary mb-2 md:mb-4">
            {title}
          </h3>

          <p className="font-poppins text-sm md:text-base leading-relaxed mb-4 md:mb-6 text-justify">
            {description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {points.map((point, index) => (
              <div key={index}>
                <h6 className="text-[16px] md:text-[20px] lg:text-[26px] xl:text-[30px] font-bold font-tunnels mb-2">
                  {point.heading}
                </h6>
                <p className="text-[12px] md:text-[14px] leading-relaxed text-justify">
                  {point.paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingReviewsSection;
