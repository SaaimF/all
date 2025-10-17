"use client";
import Image from "next/image";
import React from "react";
import TechTabs from "../common/TechTabs";
import { motion } from "framer-motion";

const TechnologiesSection = () => {
  return (
    <motion.div layout className="bg-secondary h-full overflow-hidden relative px-4 w-full flex justify-center items-center">
      {/* Background Image */}
      <Image
        src="/images/tech-bg-left.png"
        className="w-full left-0 absolute right-0 h-full object-cover"
        width={200}
        height={0}
        alt="Tech Background Left"
      />

      <div className="container relative mx-auto ">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Left Side Content */}
          <div className="md:col-span-2 py-12 sm:py-14 md:py-16 lg:py-20 xl:py-24 flex flex-col items-center text-center lg:items-start lg:text-center justify-center space-y-6 sm:space-y-8">
            <h2 className="heading1 !text-white text-center w-full">
              Technologies
            </h2>
            <TechTabs />
          </div>

          {/* Right Side Image & Animation */}
          <div className="relative mt-10 md:mt-0 min-h-[200px] md:min-h-0 hidden lg:block ">
            {/* Foreground Image */}
            <Image
              src={"/images/tech-right.png"}
              alt="Right Image"
              width={360}
              height={0}
              className="absolute left-1/2 -translate-x-1/2  bottom-0 mix-blend-darken max-w-[90%] md:max-w-full"
            />

            {/* Animated Gradient Overlay */}
            <motion.div
              className="absolute w-full h-[200%] bg-gradient-to-b from-secondary via-secondary to-transparent rounded-2xl z-0"
              initial={{ y: "0%" }}
              whileInView={{ y: "-100%" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              viewport={{ once: true, amount: 0.3 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TechnologiesSection;
