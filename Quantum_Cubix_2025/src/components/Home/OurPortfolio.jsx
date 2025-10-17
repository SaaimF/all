"use client";
import React from "react";
import Panorama from "./Panorama";
import { usePathname } from "next/navigation";

// Image imports
import { webImages, appImages, graphics, TwoDThreeD } from "@/utils/demoData";
import PanoramaSliderPremium from "./panoramaSlider";

const OurPortfolio = () => {
  const pathname = usePathname();

  let imageSet = null;

  if (pathname === "/services/web") {
    imageSet = webImages;
  } else if (pathname === "/services/app") {
    imageSet = appImages;
  } else if (pathname === "/services/graphic-design") {
    imageSet = graphics;
  } else if (pathname === "/services/ui-ux") {
    imageSet = [...webImages , ...appImages];
  } else if (pathname === "/services/motion-design") {
    imageSet = TwoDThreeD;
  } else {
    imageSet = null;
  }

  return (
    <section className="bg-[url('/images/porfoliobanner.png')] bg-no-repeat bg-cover bg-white/30 flex flex-col justify-center items-center py-20 relative ">
      <h2 className="heading1 font-tunnels !text-secondary font-bold">
          Our Portfolio
        </h2>
      

      <PanoramaSliderPremium images={imageSet} />
    </section>
  );
};

export default OurPortfolio;
