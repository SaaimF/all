"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const categories = {
  "Web Development": [
    "/images/web1.png",
    "/images/web3.png",
    "/images/web2.png",
    "/images/web9.png",
    "/images/web8.png",
    "/images/web11.png",
    "/images/web5.png",
    "/images/web4.png",
    // "/images/web7.png",
    "/images/web6.png",
    "/images/web10.png",
  ],
  "UI/UX": [
    "/images/uiux3.png",
    "/images/uiux2.png",
    "/images/uiux6.png",
    "/images/uiux1.png",
    "/images/uiux4.png",
    "/images/uiux5.png",
  ],
  Marketing: [
    "/images/maketing7.png",
    "/images/maketing6.png",
    "/images/maketing5.png",
    "/images/maketing8.png",
    "/images/maketing2.png",
    "/images/maketing4.png",
    "/images/maketing3.png",
    "/images/maketing1.png",
  ],
  "App Development": [
    "/images/app6.png",
    "/images/app4.png",
    "/images/app7.png",
    "/images/app2.png",
    "/images/app5.png",
    "/images/app8.png",
    "/images/app1.png",
    "/images/app3.png",
  ],
};

const TechTabs = () => {
  const [activeTab, setActiveTab] = useState("Web Development");

  return (
    <div className="w-full flex flex-col items-center gap-6 sm:gap-10 md:gap-12 py-6 sm:py-8 md:py-12">
      {/* Tabs */}
      <div className="relative flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 bg-white shadow-xl px-3 sm:px-6 md:px-8 py-2 rounded-lg md:rounded-full">
        {Object.keys(categories).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="relative text-sm sm:text-base md:text-md lg:text-lg font-medium px-3 sm:px-4 md:px-6 py-2 md:py-0 rounded-full transition-all duration-300 text-black cursor-pointer"
          >
            {activeTab === tab && (
              <motion.div
                layoutId="activeTab"
                className="absolute bg-primary rounded-full h-full md:h-16 w-full inset-0 top-1/2 -translate-y-1/2"
                transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              />
            )}
            <span
              className={`relative z-10 ${
                activeTab === tab ? "text-white" : ""
              }`}
            >
              {tab}
            </span>
          </button>
        ))}
      </div>

      {/* Icons */}
      <div className="flex gap-5 flex-wrap justify-center items-center min-h-[100px] px-10">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            className="flex gap-5 flex-wrap justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {categories[activeTab].map((src, idx) => (
              <motion.div
                key={idx}
                className="flex-[0_1_25%]  max-w-[80px] p-2 aspect-square bg-white rounded-full flex items-center justify-center shadow-md"
                animate={{
                  scale: [1, 0.85, 1.15, 1],
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                  duration: idx % 2 === 0 ? 1 : 2,
                  delay: 0.05 * idx,
                }}
              >
                <Image
                  src={src}
                  alt={`icon-${idx}`}
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TechTabs;
