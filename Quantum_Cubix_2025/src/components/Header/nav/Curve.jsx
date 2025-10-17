import React from "react";
import { motion } from "framer-motion";

const Curve = () => {
  const width = typeof window !== "undefined" ? window.innerWidth : 1000;

  // const initialPath = `M 0 0 L${width} 0 Q${width / 2} 500 0 1`;
  const targetPath = `M 0 0 L ${width} 0 L ${(width / 4) * 3} 0 L ${width / 4} 0 Z`;
  // const targetPath = `M 0 0 L${width} 0 Q${width / 2} 0 0 1`;
  const initialPath = `M 0 0 L ${width} 0 L ${(width / 4) * 3} ${window.innerHeight / 3} L ${width /4} ${window.innerHeight / 3} Z`;

  const curve = {
    initial: {
      d: initialPath,
    },
    enter: {
      d: targetPath,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: initialPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <svg className="absolute bottom-[-499px] left-0 w-full h-[500px] fill-white stroke-none z-[1000]">
      <motion.path
        variants={curve}
        initial="initial"
        animate="enter"
        exit="exit"
        // d={targetPath}
      />
    </svg>
  );
};

export default Curve;
