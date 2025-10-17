"use client";

import Image from "next/image";
import Counter from "../common/Counter";
import { FaPlay } from "react-icons/fa6";

const stats = [
  { number: 10000, label: "Completed Projects" },
  { number: 15000, label: "Satisfied Customers" },
  { number: 10, label: "Years Of Mastery", extraText: "+" },
  { number: 45, label: "Worldwide Honor", extraText: "+" },
];

const avatars = [
  "/images/avavtar1.png",
  "/images/avavtar2.png",
  "/images/avavtar3.png",
];

const StatsSection = () => {
  return (
    <section className="bg-[#D92743] text-white py-16 px-6 md:px-20 relative">
      <Image src={"/images/stats-bg.png"} alt="stats-bg" fill />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center container mx-auto">
        {/* Left Column */}
        <div>
          <div className="relative pl-6">
            <div className="absolute top-2 left-0 bg-gradient-to-b from-white to-transparent w-3 h-[110%]" />
            <h2 className="font-tunnels text-[28px] sm:text-[36px] md:text-[48px] font-bold leading-tight text-left">
              Trusted by Global Brands, Powered by Proven Digital Excellence
            </h2>
          </div>
          <img
            src="/images/stats-bottom-left.png"
            alt="stats-bottom-left"
            // width={800}
            // height={800}
            className="object-contain w-full h-fit rounded-lg mt-6 relative z-[1]"
          />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/images/stats-right-top.png"
              alt="stats-right-top"
              width={300}
              height={0}
              className="object-contain rounded-lg"
            />
            <Image
              src="/images/stats-right-top-2.png"
              alt="stats-right-top-2"
              width={300}
              height={0}
              className="object-contain rounded-lg"
            />
          </div>

          <p className="paragraph !text-white mt-4 text-justify text-justify">
            With hundreds of successful projects and satisfied clients
            worldwide, Quantum Cubix delivers innovative digital solutions that
            scale, perform, and lead in competitive markets.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-6 text-center">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <Counter
                  targetValue={stat.number}
                  extraText={stat.extraText || ""}
                />
                <p className="text-sm mt-2 text-justify">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center">
            {avatars.map((avatar, idx) => (
              <Image
                key={idx}
                src={avatar}
                alt="avatar"
                width={80}
                height={80}
                className="rounded-full -ml-3 border border-white"
              />
            ))}
            <div className="flex gap-2 items-center ">
              <div className="p-6 bg-white rounded-full ml-10">
                <FaPlay className="text-secondary -mr-[2px]" size={20} />
              </div>
              <h2 className="font-semibold text-xl">Watch Intro</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
