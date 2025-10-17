"use client";

import React from "react";
import Button from "../common/Button";
import Image from "next/image";

const BookAnAppointment = ({
  heading = "Book An Appointment",
  description = "Let’s bring your idea to life. Schedule a call with our experts to discuss your project goals, timelines, and tech roadmap.",
  buttonText = "Contact Us",
  backgroundImage = "/images/book-appointment-bg.png",
  rightSideImage = "/images/book-appointment-right.png",
  color = "bg-card",
  href = "/contact",
}) => {
  return (
    <div className="bg-white py-20 overflow-hidden">
      <div
        className={`relative container  mx-auto ${color} rounded-2xl px-6 py-12 sm:p-10 md:p-[50px] `}
        style={{
          width: "calc(100% - 5rem)",
        }}
      >
        {/* Background Image */}
        <Image
          src={backgroundImage}
          alt="appointment background"
          fill
          className="object-cover opacity-10"
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="w-full space-y-4">
            <h2 className="heading2 !text-white">{heading}</h2>

            <p className="paragraph !text-white/80 w-full  md:w-1/2 pb-4 text-justify">{description}</p>

            {buttonText !== "" && (
              <Button variant="secondary" text={buttonText} href={href} />
            )}
          </div>

          {/* Right Side Image */}
          {rightSideImage && (
            <Image
              src={rightSideImage}
              alt="appointment visual"
              width={1000}
              height={200}
              className={`object-contain h-full scale-180 w-[350px] drop-shadow-2xl absolute bottom-10 right-0 hidden md:block`}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default BookAnAppointment;
