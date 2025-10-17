"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { cardsData } from "@/utils/demoData";
import Card from "../common/Card";
gsap.registerPlugin(ScrollTrigger);

const OurServices = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;

    cards.forEach((card, index) => {
      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: `top bottom-=6.25rem`, // 100px -> 6.25rem
          end: `top top+=2.5rem`,       // 40px -> 2.5rem
          scrub: true,
          markers: false, // Change to true for debugging
          invalidateOnRefresh: true,
        },
        ease: "none",
        scale: 1 - (cards.length - index) * 0.025,
      });

      ScrollTrigger.create({
        trigger: card,
        start: "top top",
        pin: true,
        pinSpacing: false,
        markers: false, // Change to true for debugging
        id: "pin",
        end: "max",
        invalidateOnRefresh: true,
      });
    });

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <div className="w-full flex justify-center items-center bg-white py-20 ">
      <div className=" flex justify-center items-center md:items-start flex-col container mx-auto ">
        {/* Headings */}
        <div className=" capitalize  flex justify-center flex-col items-center md:items-start px-5 ">
          <h1 className="!text-secondary font-tunnels font-bold heading1 leading-none">
            Our Services
          </h1>
          <p className="heading2 !text-black !font-poppins !font-light text-justify">
            We Offer Great{" "}
            <br />
            <span className="font-bold text-secondary">services</span> &{" "}
            <span className="text-secondary font-bold">solutions</span>
          </p>
        </div>

        {/* Cards */}
        <div className="flex justify-center pt-10 md:pt-0">
          <div className="cards">
            {cardsData.map((card, idx) => {
              const targetScale = 1 - (cardsData.length - idx) * 0.05;
              return (
                <Card
                  key={`p_${idx}`}
                  i={idx}
                  {...card}
                  range={[idx * 0.25, 1]}
                  targetScale={targetScale}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
