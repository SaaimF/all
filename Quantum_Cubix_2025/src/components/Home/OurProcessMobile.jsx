"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Image from "next/image";
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
const dummyTexts = [
  {
    text: "Discovery",
    description: "We understand your vision, goals, and project unique requirements.",
    x: "10%",
    y: "10%",
  },
  {
    text: "Strategy",
    description: "We craft a detailed roadmap and tailored plan for success.",
    x: "20%",
    y: "20%",
  },
  {
    text: "Design",
    description:
      "We create intuitive interfaces and captivating visuals for your brand.",
    x: "30%",
    y: "30%",
  },
  {
    text: "Develop",
    description:
      "Our experts build robust, scalable, and high-performing digital solutions.",
    x: "40%",
    y: "20%",
  },
  {
    text: "Launch",
    description: "We deploy your solution, ensuring seamless go-live and optimal performance.",
    x: "50%",
    y: "10%",
  },
  {
    text: "Support",
    description:
      "We provide ongoing maintenance and dedicated support for lasting performance.",
    x: "50%",
    y: "10%",
  },
];
function OurProcessMobile() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const carRef = useRef(null);
  const [positions, setPositions] = useState([]);
  useEffect(() => {
    const width = window.innerWidth;
    let newPositions = [];
    if (width >= 320 && width < 768) {
      // md
      newPositions = [
        { x: "50%", y: "9%" },
        { x: "50%", y: "27%" },
        { x: "50%", y: "43%" },
        { x: "50%", y: "61%" },
        { x: "50%", y: "76%" },
        { x: "50%", y: "93%" },
      ];
    } else {
      // mobile or 2xl+
      newPositions = []; // or mobile-specific if needed
    }
    setPositions(newPositions);
  }, []);
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top+=40%",
        end: "bottom top",
        scrub: true,
        // pin: true,
        // markers: true,
        // pinSpacing: true,
        onUpdate: (self) => {
          const direction = self.direction; // 1 = down, -1 = up
          if (carRef.current) {
            gsap.to(carRef.current, {
              scaleX: direction === 1 ? 1 : -1,
              duration: 1,
              ease: "power2.out",
            });
          }
        },
      },
    });
    // Car moves along the path
    tl.to(
      carRef.current,
      {
        motionPath: {
          path: pathRef.current,
          align: pathRef.current,
          autoRotate: true,
          alignOrigin: [0.5, 0.5],
        },
        duration: 0.3,
        // ease: "none",
      },

    );
    // Reveal texts as car progresses
    // const delayStep = 1 / (dummyTexts.length + 1); // evenly spaced reveals
    // dummyTexts.forEach((_, i) => {
    //   tl.fromTo(
    //     `.text-${i}`,
    //     { opacity: 0, scale: 0.8 },
    //     {
    //       opacity: 1,
    //       scale: 1,
    //       //   duration: 0.1,
    //     //   ease: "back.out(1.7)",
    //     },
    //     i * delayStep
    //   );
    //   if (i > 0) {
    //     tl.to(
    //       `.text-${i - 1}`,
    //       {
    //         opacity: 0,
    //         duration: 0.2,
    //         ease: "power1.out",
    //       },
    //       i * delayStep
    //     );
    //   }
    // });
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
  return (
    <>
      {/* :white_check_mark: SCROLL SECTION */}
      <div className="bg-black text-white relative flex flex-col  overflow-hidden justify-center items-center  gap-20 py-20 bg-[url('/images/OurProcess-bg.png')] bg-no-repeat bg-cover bg-blend-luminosity">
        <h1 className="heading1">
          Our Process
        </h1>
        <div
          className="min-h-[150vh] flex justify-center items-center relative container mx-auto "
          ref={sectionRef}
        >
          {/* Background Image (optional road style) */}
          <Image
            fill
            src="/images/TrackMobile.svg"
            alt=""
            className="w-full  h-full"
          />
          {/* SVG Path */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 383.7 1500"
            xmlSpace="preserve"
            className="absolute w-full h-full"
          >
            <g />
            <g />
            <g />
            <g />
            <g />
            <g />
            <g />
            <g />
            <g />
            <g />
            <path
              ref={pathRef}
              d="M340.2 0v265c0 5.5-4.5 10-10 10H53.5c-5.5 0-10 4.5-10 10v230c0 5.5 4.5 10 10 10h276.7c5.5 0 10 4.5 10 10v230c0 5.5-4.5 10-10 10H53.5c-5.5 0-10 4.5-10 10v229c0 5.5 4.5 10 10 10h276.7c5.5 0 10 4.5 10 10v231c0 5.5-4.5 10-10 10H53.5c-5.5 0-10 4.5-10 10v215"
              style={{
                fill: "none",
                stroke: "none",
                strokeWidth: 3,
                strokeMiterlimit: 10,
              }}
            />
          </svg>
          {/* Road Icons */}
          <Image
            fill
            src="/images//TrackMobile-Icons.svg"
            className="absolute  w-full h-full z-20 "
            alt=""
          />
          {/* Car */}
          <Image
            width={50}
            height={50}
            ref={carRef}
            src="/images/car.png"
            className="absolute top-0 right-0 w-16 rotate-90 z-10"
            alt="Car"
          />
          {/* Text Labels */}
          {dummyTexts.map((text, i) => (
            <div
              key={i}
              className={`text-${i} absolute text-white text-center z-30 w-1/2 flex flex-col justify-center items-center gap-1`}
              style={{
                top: positions[i]?.y,
                left: positions[i]?.x,
                transform: "translate(-50%, -50%)",
              }}
            >
              <h2 className="heading2">{text.text}</h2>
              <p className="paragraph !text-white w-2/3">{text.description}</p>
            </div>
          ))}
        </div>
        {/* Extra scroll room for unpinning */}
      </div>
    </>
  );
}
export default OurProcessMobile;
