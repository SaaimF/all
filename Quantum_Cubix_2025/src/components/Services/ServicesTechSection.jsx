"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { usePathname } from "next/navigation";

// Icon Arrays by service
import {
  webTech,
  appTech,
  threeDTech,
  marketing,
  quality,
  uiux,
  graphic,
} from "@/utils/demoData";

const ServicesTechSection = () => {
  const pathname = usePathname();

  // Icon list + dynamic heading
  let icons = [];
  let heading = "Technologies We Use";

  if (pathname === "/services/web") {
    icons = webTech;
    heading = "Technologies for Web Development";
  } else if (pathname === "/services/app") {
    icons = appTech;
    heading = "Technologies for App Development";
  } else if (pathname === "/services/graphic-design") {
    icons = graphic;
    heading = "Technologies for Graphic Design";
  } else if (pathname === "/services/digital-marketing") {
    icons = marketing;
    heading = "Technologies for Digital Marketing";
  } else if (pathname === "/services/qa") {
    icons = quality;
    heading = "Technologies for Quality Assurance";
  } else if (pathname === "/services/ui-ux") {
    icons = uiux;
    heading = "Technologies for UI/UX Design";
  } else if (pathname === "/services/motion-design") {
    icons = threeDTech;
    heading = "Technologies for Motion & 3D Design";
  }

  return (
    <div className="bg-secondary h-full overflow-hidden relative">
      {/* Background Image */}
      <Image
        src="/images/tech-bg-left.png"
        className="w-auto left-0 absolute right-0 h-full object-cover"
        width={200}
        height={0}
        alt="Tech Background Left"
      />

      <div className="container relative mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Left Side */}
          <div className="md:col-span-2 py-[60px] md:py-[100px] flex flex-col items-center text-center justify-center">
            <h2 className="heading1 text-white mb-8 leading-tight text-center">
              Technologies for
              <br />
              <span className="">
                {heading.replace("Technologies for", "").trim()}
              </span>
            </h2>

            {/* Icon Grid */}
            <div className="flex flex-wrap gap-6 justify-center">
              {icons.map((icon, i) => (
                <motion.div
                  key={i}
                  className="flex-[0_1_25%] max-w-[80px] w-full h-[80px] bg-white rounded-full flex items-center justify-center shadow-md"
                  animate={{ scale: [1, 0.85, 1.15, 1] }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                    duration: i % 2 === 0 ? 1 : 2,
                    delay: 0.05 * i,
                  }}
                >
                  <Image
                    src={icon}
                    alt={`Tech Icon ${i + 1}`}
                    width={50}
                    height={50}
                    className="object-contain w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative mt-10 md:mt-0 min-h-[200px] md:min-h-0 hidden lg:block pt-[60px]">
            <Image
              src={"/images/tech-right.png"}
              alt="Right Image"
              width={400}
              height={0}
              className="relative pt-10 right-4 bottom-0 mix-blend-darken max-w-[90%] md:max-w-full"
            />
            <motion.div
              className="absolute w-full h-[calc(200% - 2.5rem)] bg-gradient-to-b from-secondary via-secondary to-transparent rounded-2xl z-0"
              initial={{ y: "0%" }}
              whileInView={{ y: "-100%" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              viewport={{ once: true, amount: 0.3 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesTechSection;
