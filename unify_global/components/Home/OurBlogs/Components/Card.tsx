"use client";
import Image from "next/image";
import { useMemo, useRef } from "react";
import { useTransform, useScroll, motion } from "framer-motion";

const Card = ({
  image,
  title,
  dec,
  src,
  link,
  i,
  bgColor,
}) => {
  const imageContainerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [3, 1]);
  const cardScale = useTransform(scrollYProgress, [1, 10], [30, 20]);


  return (
    <div className="flex pt-10 justify-center sticky top-0 scale-95 md:scale-90 2xl:scale-80 items-center w-fit h-fit">
      <motion.div
        className="relative bg-[url('/images/homepage/journybg.png')] bg-no-repeat bg-contain  grid lg:grid-cols-2  rounded-3xl w-[90%] xl:w-2/3 overflow-hidden p-10 xl:p-10 origin-top gap-10 "
        style={{
          backgroundColor: bgColor,
          top: `calc(-5vh + ${i * 5}px)`,
          scale: `${cardScale}`
        }}
      >
        {/* Left side */}
        <div className=" flex flex-col gap-10 md:gap-10 justify-between">
          <div className="bg-[url('/images/homepage/journybg.png')] bg-contain bg-no-repeat mix-blend-overlay opacity-50 w-full h-full absolute -z-1"></div>
          <div className="flex flex-col gap-0 md:gap-10">
            <h1 className="heading1 !text-[3rem] md:!text-[3rem] !text-left ">{title}</h1>
            <p className="paragraph !text-white text-justify">{dec.map((t) => (t))}</p>
          </div>
          <button className={`${i % 2 === 0 ? "bg-primary" : "bg-secondary"} py-4 rounded-3xl `}>sdsdsdsdsdsdsd</button>
        </div>

        {/* Right side - image with scaling */}
        <div
          ref={imageContainerRef}
          className="relative   hidden lg:block  rounded-3xl overflow-hidden"
        >
          <motion.div className="relative  " style={{ scale: imageScale }}>
            <Image
              width={400}
              height={300}
              src={`${image}`}
              alt="image"
              className="object-cover w-full h-full aspect-square"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Card;