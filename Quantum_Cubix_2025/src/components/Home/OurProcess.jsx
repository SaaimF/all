'use client';
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { usePathname } from "next/navigation";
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
function OurProcess() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const carRef = useRef(null);
  const [positions, setPositions] = useState([]);
  const pathname = usePathname()
  useEffect(() => {
    const width = window.innerWidth;
    let newPositions = [];
    if (width >= 768 && width < 1024) {
      // md
      newPositions = [
        { x: "8%", y: "-30%" },
        { x: "27%", y: "125%" },
        { x: "43%", y: "-30%" },
        { x: "60%", y: "125%" },
        { x: "77%", y: "-30%" },
        { x: "93%", y: "125%" },
      ];
    } else if (width >= 1024 && width < 1280) {
      // lg
      newPositions = [
        { x: "8%", y: "-20%" },
        { x: "26%", y: "120%" },
        { x: "44%", y: "-20%" },
        { x: "60%", y: "120%" },
        { x: "76%", y: "-20%" },
        { x: "92%", y: "120%" },
      ];
    } else if (width >= 1280 && width < 1536) {
      // xl
      newPositions = [
        { x: "9%", y: "-15%" },
        { x: "26%", y: "115%" },
        { x: "43%", y: "-15%" },
        { x: "60%", y: "115%" },
        { x: "76%", y: "-15%" },
        { x: "93%", y: "115%" },
      ];
    } else if (width >= 1536 && width < 1920) {
      // xl
      newPositions = [
        { x: "9%", y: "-15%" },
        { x: "26%", y: "115%" },
        { x: "43%", y: "-15%" },
        { x: "60%", y: "115%" },
        { x: "76%", y: "-15%" },
        { x: "93%", y: "115%" },
      ];
    } else if (width >= 1920 && width < 2526) {
      // xl
      newPositions = [
        { x: "9%", y: "-10%" },
        { x: "26%", y: "110%" },
        { x: "43%", y: "-10%" },
        { x: "60%", y: "110%" },
        { x: "76%", y: "-10%" },
        { x: "92%", y: "110%" },
      ];
    } else {
      // mobile or 2xl+
      newPositions = []; // or mobile-specific if needed
    }
    setPositions(newPositions);
  }, []);
  
 useEffect(() => {
  if (!sectionRef.current || !pathRef.current || !carRef.current) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom+=1000 top",
      scrub: 1,
      pin: true,
      pinSpacing: true,
      onUpdate: (self) => {
        const direction = self.direction;
        gsap.to(carRef.current, {
          scaleX: direction === 1 ? 1 : -1,
          duration: 1,
          ease: "power2.out",
        });
      },
    },
  });

  tl.to(carRef.current, {
    motionPath: {
      path: pathRef.current,
      align: pathRef.current,
      autoRotate: true,
      alignOrigin: [0.5, 0.5],
    },
    duration: 0.7,
    ease: "none",
  });
dummyTexts.forEach((_, i) => {
  const el = document.querySelector(`.text-${i}`);
  if (el) {
    gsap.set(el, { opacity: 0, scale: 0.8 }); // 👈 force reset state
    tl.to(el, {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: "back.out(1.7)",
    }, i * (1 / (dummyTexts.length + 1)));
  }
});

  // ✅ Cleanup on unmount
  return () => {
    tl.kill();                 // kill timeline
// ScrollTrigger.getAll().forEach((trigger) => trigger.kill());    
ScrollTrigger.refresh();   // global refresh
  };
}, [pathname]); // 🔥 re-run jab route change ho


  return (
    <>
      {/* :white_check_mark: SCROLL SECTION */}
      <div  className="md:block bg-black text-white relative min-h-[300vh] flex flex-col pt-10 overflow-hidden bg-[url('/images/OurProcess-bg.png')] bg-no-repeat bg-cover bg-blend-luminosity">
        <h1 className="heading1 !text-secondary">
          Our Process
        </h1>
        <div
          className="h-[100vh] flex justify-center items-center"
          ref={sectionRef}
        >
          {" "}
          {/* gives space for pin to work */}
          <div className="container mx-auto relative ">
            {/* Optional background image */}
            <img src="/images/myTrack.svg" alt="" className="w-2/2" />
            {/* Road */}
            <svg
              id="Layer_1"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              x="0px"
              y="0px"
              viewBox="0 0 1500 299.7"
              xmlSpace="preserve"
              className="absolute top-0 left-0 w-full h-full"
            >
              <defs>
                <style>
                  {`.st0 {
              fill: none;
              stroke: #FFFFFF;
              stroke-width: 3;
              stroke-miterlimit: 10;
              stroke-dasharray: 18, 18;
            }
            .st1 {
              display: none;
              fill: #D62E49;
            }`}
                </style>
              </defs>
              <g id="Layer_1_00000134958401624794513030000017246613614439645864_" />
              <g id="Dev_Track" />
              <g id="Layer_2_00000139257120070356067840000000459054418045389753_" />
              <g id="Layer_15" />
              <g id="Layer_4" />
              <g id="Layer_5" />
              <g id="Layer_7" />
              <g id="Layer_12" />
              <g id="Layer_11" />
              <g id="Layer_14" />
              <path
                ref={pathRef}
                className="st0"
                d="M0,1.5h265c5.5,0,10,4.5,10,10v276.7c0,5.5,4.5,10,10,10h230c5.5,0,10-4.5,10-10V11.5c0-5.5,4.5-10,10-10h230
           c5.5,0,10,4.5,10,10v276.7c0,5.5,4.5,10,10,10h229c5.5,0,10-4.5,10-10V11.5c0-5.5,4.5-10,10-10h231c5.5,0,10,4.5,10,10v276.7
           c0,5.5,4.5,10,10,10h215"
              />
              {/* Hidden rectangles */}
              <rect y={618.2} className="st1" width={250} height={50} />
              <rect
                x={275}
                y={1014.9}
                className="st1"
                width={250}
                height={50}
              />
              <rect x={525} y={618.2} className="st1" width={250} height={50} />
              <rect
                x={775}
                y={1014.9}
                className="st1"
                width={250}
                height={50}
              />
              <rect
                x={1025}
                y={618.2}
                className="st1"
                width={250}
                height={50}
              />
              <rect
                x={1250}
                y={1014.9}
                className="st1"
                width={250}
                height={50}
              />
            </svg>
            {/* road icons */}
            <img
              src="/images/myTrackIcon.svg"
              className="absolute top-0 left-0 z-10"
              alt=""
            />
            {/* Car */}
            <img
              ref={carRef}
              src="/images/car.png"
              className="absolute top-0 left-0 w-10 md:w-10 md:20 lg:w-16"
              alt=""
            />
            {dummyTexts.map((text, i) => (
              <div
                key={i}
                className={`text-${i} absolute text-xl font-bold text-white text-center w-1/6`}
                style={{
                  top: positions[i]?.y,
                  left: positions[i]?.x,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <h1 className="ourProcessHeading ">{text.text}</h1>
                <p className="ourProcessParagraph">{text.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
export default OurProcess;