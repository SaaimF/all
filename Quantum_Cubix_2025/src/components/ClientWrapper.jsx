"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import MorphSection from "@/components/MorphSection";

gsap.registerPlugin(ScrollTrigger);

export default function ClientWrapper({ children }) {
  return (
    <>
      <MorphSection />
      {children}
    </>
  );
}
