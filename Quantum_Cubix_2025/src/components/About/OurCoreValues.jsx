"use client";
import Image from "next/image";
import React from "react";

const coreValues = [
  {
    title: "Innovation That Drives Impact",
    description:
      "We embrace forward-thinking ideas and emerging technologies to deliver meaningful, measurable impact, turning challenges into opportunities for growth, efficiency, and long-term value.",
  },
  {
    title: "Client-Centric Collaboration",
    description:
      "Your vision leads our process. We prioritize transparent communication, shared goals, and adaptive strategies that align with your unique business needs at every stage.",
  },
  {
    title: "Excellence Without Compromise",
    description:
      "From design to deployment, we uphold the highest standards, ensuring every solution is reliable, scalable, and tailored to perform in real-world, high-demand environments.",
  },
];

const OurCoreValues = () => {
  return (
    <section className="relative py-14 lg:py-20 overflow-hidden ">
      <Image
      fill
      src={"/images/cubic-bg2.png"}
      alt=""
      className="object-cover opacity-25 bg-secondary/50 bg-blend-luminosity mix-blend-luminosity "
      />
      {/* Background Image */}
      <div className="  " />

      {/* White Overlay */}
      {/* <div className="absolute  bg-blend-luminosity z-10" /> */}

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="heading1 !text-secondary !mb-16">Our Core Values</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {coreValues.map((value, i) => (
            <div key={i} className="relative p-4 sm:p-6">
              {/* Large Number Badge */}
              <h1
                className="font-tunnels font-extrabold absolute 
             -top-[30px] sm:-top-[40px] md:-top-[50px] 
             left-1 sm:left-2 
             text-[60px] sm:text-[80px] md:text-[100px] lg:text-[120px] 
             text-secondary/40 
             leading-none"
              >
                {`0${i + 1}`}
              </h1>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-tunnels text-secondary">
                {value.title}
              </h2>

              <p className="paragraph text-justify">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurCoreValues;
