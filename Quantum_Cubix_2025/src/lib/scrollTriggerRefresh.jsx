"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollTriggerRefresh() {
  const pathname = usePathname();

  useEffect(() => {
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => clearTimeout(id);
  }, [pathname]);

  return null;
}
