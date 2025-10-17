import React, { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export const Formatter = {
  number: (value) => {
    const absValue = Math.abs(value);
    if (absValue >= 1_000_000) {
      return (value / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    } else if (absValue >= 1_000) {
      return (value / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    }
    return Math.floor(value).toString();
  },
};

export default function Counter({
  format = Formatter.number,
  targetValue,
  direction = "up",
  delay = 0,
  className,
  extraText,
}) {
  const ref = useRef(null); // ✅ Create DOM ref
  const isInView = useInView(ref, { once: true }); // ✅ Pass to useInView

  const isGoingUp = direction === "up";
  const motionValue = useMotionValue(isGoingUp ? 0 : targetValue);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 80,
  });

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      motionValue.set(isGoingUp ? targetValue : 0);
    }, delay);

    return () => clearTimeout(timer);
  }, [isInView, delay, isGoingUp, targetValue, motionValue]);

  useEffect(() => {
    return springValue.on("change", (v) => {
      setCurrent(v);
    });
  }, [springValue]);

  return (
    <span
      ref={ref}
      className={cn("text-4xl font-bold text-foreground", className)}
    >
      {format(current)}
      {extraText}
    </span>
  );
}
