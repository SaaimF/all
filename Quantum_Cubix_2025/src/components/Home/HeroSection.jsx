import React, { Suspense } from "react";
import WebGl from "../React-Three-fiber/WebGl";
import Link from "next/link";
import Loading from "@/app/loading";

const HeroSection = () => {
  return (
    <div className=" h-screen  relative   flex  justify-start  items-start md:items-center ">
      <div className="flex justify-center md:justify-start  items-center md:items-start pt-40 md:pt-0 container mx-auto flex-col  relative z-50 pointer-events-none">
        <h1 className="relative z-10 text-[14vw] leading-[14vw]  md:text-[10vw] w-2/3 font-tunnels font-black text-white text-center  md:text-start md:leading-[10vw] ">
          Enhance Your <span className="text-secondary">Digital</span> Success
        </h1>
        <div className="flex md:flex-row flex-col gap-4 sm:gap-6 mt-8 items-center  ">
              <Link href="/contact" className="group relative inline-block whitespace-nowrap z-50 pointer-events-auto">
                <button className="w-full group relative px-6 py-3 sm:px-8 sm:py-4 bg-secondary text-white font-semibold text-base sm:text-lg rounded-lg hover:bg-secondary/90 transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get Started
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary to-secondary/80 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </Link>
              
              <Link href="/portfolio" className="group relative inline-block pointer-events-auto">
                <button className="w-full group relative px-7 py-3 sm:px-8.5 sm:py-3.5 bg-transparent border-2 border-white text-white font-semibold text-base sm:text-lg rounded-lg hover:bg-secondary hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Portfolio
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-secondary rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </Link>
            </div>
      </div>
      <div className="absolute inset-0">
        <Suspense fallback={<Loading />}>
          <WebGl />
        </Suspense>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-40 md:h-60 bg-gradient-to-t from-black to-transparent z-20" />
    </div>
  );
};

export default HeroSection;
