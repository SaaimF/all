"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { HiOutlineArrowRight } from "react-icons/hi";
import AnimatedButton from "@/components/common/AnimatedButton";
import { our_Process_Data } from "@/utils/dummyData";

export default function StickyScrollRevealDemo() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const totalSections = our_Process_Data.length;
    const sectionHeight = 1 / totalSections;
    const currentIndex = Math.min(
      totalSections - 1,
      Math.floor(latest / sectionHeight)
    );
    setActiveIndex(currentIndex);
  });

  return (
    <section
      className="bg-secondary bg-cover bg-center bg-no-repeat bg-blend-lighten py-12 md:py-24 text-white"
      style={{
        backgroundImage: "url('/images/homepage/reviewbg.png')",
      }}
    >
      <div className="container mx-auto p-4 md:p-6">
        <div ref={ref} className="flex flex-col lg:flex-row gap-10 relative">
          {/* LEFT SIDE CONTENT */}
          <div className="lg:w-[50%] py-10 space-y-12">
            {/* Header */}
            <div className="relative">
              <h3 className="sub-heading text-white font-bold leading-tight">
                Our product <br /> development process
              </h3>
              <AnimatedButton
                text="View More"
                icon={HiOutlineArrowRight}
                textColor="#fff"
                hoverColor="#00f4c5"
                fontSize="text-lg"
                iconSize={28}
                className="mt-10 rounded-md cursor-pointer"
                onClick={() => console.log("Button clicked!")}
              />
            </div>

            {/* Timeline */}
            <div className="flex gap-6 mt-10 relative">
              {/* Vertical Line */}
              <div className="relative">
                <div className="absolute left-[6px] top-0 w-[2px] h-full bg-[#ffffff40]" />
              </div>

              {/* Data List */}
              <div className="flex flex-col space-y-24 sm:w-[80%] pb-20">
                {our_Process_Data.map((item, ind) => (
                  <motion.div
                    key={ind}
                    className="space-y-5"
                    animate={{
                      opacity: activeIndex === ind ? 1 : 0.5,
                      scale: activeIndex === ind ? 1 : 0.98,
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="heading3">{item.date}</p>
                    <h3 className="text-primary sub-heading font-bold">
                      {item.title}
                    </h3>
                    <p className="heading3 font-light text-justify leading-relaxed text-gray-200">
                      {item.dec}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE STICKY IMAGE (auto change on scroll) */}
          <div className="lg:w-[50%] mx-auto relative">
            <div className="sticky top-32 h-[500px] w-full flex justify-center items-center">
              {our_Process_Data.map((item, ind) => (
                <motion.div
                  key={ind}
                  className="absolute"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: activeIndex === ind ? 1 : 0,
                    scale: activeIndex === ind ? 1 : 1.05,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={800}
                    height={800}
                    className="w-[500px] object-contain rounded-full"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
