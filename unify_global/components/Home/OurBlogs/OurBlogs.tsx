"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Card from "./Components/Card";
import { our_blogs } from "@/utils/dummyData";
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
    <div className="bg-bg-secondary">
      <div className="">
        {/* Headings */}
        <div className="flex items-center justify-center pt-4 ">
          
          <p className="sub-heading font-bold !text-black font-merriweather ">
            Our Blogs
          </p>
        </div>

        {/* Cards */}
        <div className="flex justify-center pt-10 md:pt-0">
          <div className="cards">
            {our_blogs.map((card, idx) => {
              const targetScale = 1 - (our_blogs.length - idx) * 0.05;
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