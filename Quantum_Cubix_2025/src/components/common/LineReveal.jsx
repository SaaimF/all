// components/common/LineReveal.tsx
"use client";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function LineReveal({ children }) {
  const controls = useAnimation();
  const [ref, inView] = useInView({
  rootMargin: "0px 0px -10% 0px", // when element is 90% from top
    triggerOnce: false, // change to true if you only want to animate once
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  return (
    <motion.p
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className="line"
    >
      {children}
    </motion.p>
  );
}
