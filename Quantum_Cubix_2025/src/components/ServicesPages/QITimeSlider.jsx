"use client";

import { QITimerData } from "@/utils/demoData";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SLIDE_DURATION = 5000;

const QITimeSlider = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % QITimerData.length);
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [activeIdx]);

  return (
    <div className="py-16 px-4 sm:px-6 md:px-10 lg:px-20 flex justify-center items-center">
      <div className="w-full container flex flex-col lg:flex-row items-start justify-center gap-10">
        {/* Left Side: List Items */}
        <div className="space-y-5 flex-1">
          {QITimerData.map((QITimerElem, idx) => {
            const isActive = idx === activeIdx;

            return (
              <motion.div
                key={idx}
                layout
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer p-5 rounded-3xl relative overflow-hidden transition-colors duration-300 ${
                  isActive ? "bg-secondary" : "bg-white"
                } min-h-[140px]`}
              >
                <div className="flex gap-5 items-center">
                  <Image
                    width={20}
                    height={20}
                    src={isActive ? QITimerElem.activeIcon : QITimerElem.icon}
                    alt="icon"
                    className="object-contain"
                  />
                  <h1
                    className={`heading4 text-base sm:text-lg md:text-xl lg:text-2xl font-tunnels ${
                      isActive ? "!text-white" : "!text-black"
                    }`}
                  >
                    {QITimerElem.heading}
                  </h1>
                </div>

                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key="paragraph"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="!text-white text-sm">
                        {QITimerElem.paragraph}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {isActive && (
                  <div className="w-full bg-gray-200 rounded-b-3xl h-1 absolute bottom-0 left-0 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{
                        duration: SLIDE_DURATION / 1000,
                        ease: "linear",
                      }}
                      className="bg-gray-600 h-1 rounded-b-3xl"
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Right Side: Image */}
        <div className=" h-auto flex-1">
          <Image
            width={800}
            height={600}
            src={"/images/QA-Img.jpg"}
            alt="slider-img"
            className="object-cover rounded-3xl w-full h-full max-h-[400px] sm:max-h-[500px] md:max-h-[550px] lg:max-h-[600px]"
          />
        </div>
      </div>
    </div>
  );
};

export default QITimeSlider;
