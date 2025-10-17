"use client";
import React, { useEffect, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

type CounterProps = {
  start?: number;
  end: number;
  duration?: number;
  delay?: number;
  suffix?: string;
  label?: string;
  className?: string;
};

const formatNumber = (n: number) => {
  return Math.round(n).toLocaleString();
};

export default function Counter({
  start = 0,
  end,
  duration = 1.5,
  delay = 0,
  suffix = "+",
  label = "Completed Projects",
  className = "",
}: CounterProps) {
  const motionVal = useMotionValue(start);
  const [display, setDisplay] = useState<number>(start);

  useEffect(() => {
    const controls = animate(motionVal, end, {
      duration,
      delay,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });

    return () => controls.stop();
  }, [end, duration, delay, motionVal]);

  return (
    <div
      className={`flex flex-col items-start justify-center text-center ${className}`}
    >
      <motion.div
        className="flex items-baseline text-4xl md:text-5xl font-semibold tracking-tight"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <span className="text-secondary sub-heading font-bold">{formatNumber(display)}</span>
        <motion.span
          className="text-primary font-bold lg:text-[70px] md:text-[35px] text-[20px] ml-1"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          {suffix}
        </motion.span>
      </motion.div>

      <p className="text-secondary heading3 mt-1 font-medium">
        {label}
      </p>
    </div>
  );
}