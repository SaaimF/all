import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useLenis = () => {
  const lenisRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.5,
      smooth: true,
      smoothTouch: false,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
      lenisRef.current.scrollTo(0, { immediate: true });

    return () => {
      lenis.destroy();
    // ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // 👇 route change pe top scroll + refresh
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }

    // setTimeout(() => {
    //   ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    //   ScrollTrigger.refresh();
    // }, 100);
  }, [pathname]);
};
