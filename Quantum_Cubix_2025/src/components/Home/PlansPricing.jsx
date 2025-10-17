"use client";
import { plansPricing } from "@/utils/demoData";
import { motion } from "framer-motion";
import React from "react";
import { TiTick } from "react-icons/ti";

const PlansPricing = () => {
  return (
    <div className="w-full py-36   bg-[#323232] flex justify-center">
      <div className="max-w-6xl  mx-auto flex flex-col justify-center items-center gap-10">
        <div className="w-full flex flex-col justify-start items-start px-10">
          <h1 className="heading2 font-tunnels  !text-secondary">
            Plans & Pricing
          </h1>
          <p className="text-center lg:text-left text-justify">
            Whether your time-saving automation needs are large or small, we’re
            here to help you scale.
          </p>
        </div>
        <div className="flex flex-col w-full  md:flex-row gap-6 justify-center  md:bg-[#aaa] rounded-3xl px-10">
          {plansPricing.slice(1).map((plan, idx) => {
            const isMain = idx === 2;

            return (
              <motion.div
                key={idx}
                whileHover={{
                  backgroundColor: isMain ? "#d92e4d" : "#d92e4d",
                  color: "#ffffff",
                  transition: { duration: 0.3, ease: "easeInOut" },
                }}
                className={` 
  rounded-3xl p-8 w-full md:w-1/3 h-full flex flex-col justify-between group relative
  transition-transform duration-300 ease-out
  ${
    isMain
      ? "bg-[#d92e4d] text-white shadow-[0px_20px_50px_rgba(217,46,77,0.7)] md:-translate-y-6"
      : "text-[#d92e4d] md:bg-transparent bg-[#aaa] md:hover:-translate-y-6 transition-all "
  }
`}
              >
                {isMain && (
                  <span className="absolute top-[-15px] right-4 bg-black text-xs px-3 py-1 rounded-full font-semibold">
                    MOST POPULAR
                  </span>
                )}

                <div className="relative z-10">
                  <h3 className="text-[32px] font-bold mb-2 font-tunnels">
                    {plan.cardHeading}
                  </h3>
                  <p className="text-[16px] mb-4 text-white text-justify">
                    {plan.cardSubTitle}
                  </p>

                  <ul
                    className={`space-y-2 mb-6 h-[200px]  ${
                      isMain ? "overflow-auto" : "overflow-hidden"
                    }
                      [&::-webkit-scrollbar]:w-2
                      [&::-webkit-scrollbar-track]:bg-white/30
                      [&::-webkit-scrollbar-thumb]:bg-white 
                      [&::-webkit-scrollbar-thumb]:rounded-2xl
                      [&::-webkit-scrollbar-track]:rounded-2xl`}
                  >
                    {plan.points.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-[18px] text-white"
                      >
                        <TiTick
                          className={`rounded-full ${
                            isMain
                              ? "text-white bg-white/20 "
                              : "text-[#d92e4d] bg-[#d92e4d]/20 group-hover:text-white group-hover:bg-white/40 "
                          }`}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10">
                  <button
                    className={`w-full py-2 px-4 rounded-full font-semibold transition-all duration-300 ${
                      isMain
                        ? "bg-black text-white"
                        : "bg-white text-[#d92e4d] group-hover:text-white group-hover:bg-black hover:text-white"
                    }`}
                  >
                    {plan.btn}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PlansPricing;
