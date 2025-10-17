"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "./nav";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  const [isActive, setIsActive] = useState(false);
  const pathname = usePathname();
  const button = useRef(null);

  // Close nav on route change
  useEffect(() => {
    if (isActive) setIsActive(false);
  }, [pathname]);

  // Block scrolling when navigation is active
  useEffect(() => {
    if (isActive) {
      // Block scrolling when nav is open
      document.body.style.overflow = 'hidden';
    } else {
      // Restore scrolling when nav is closed
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to ensure scrolling is restored
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isActive]);

  return (
    <>
      {/* Logo Row (non-fixed) */}
      <div className="max-w-screen-[1440px] mx-auto px-2 md:px-12 md:py-4 py-4 flex items-center justify-between absolute w-full top-0 left-0 z-[1000]">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center justify-center md:gap-4 gap-1"
        >
          <Image src="/images/logo.png" width={67.7} height={50} alt="logo" />
          <h4 className="uppercase text-[12px] md:text-[14px] font-poppins font-normal hidden md:block text-secondary">
            Quantum Cubix
          </h4>
        </Link>
      </div>

      {/* Burger Button Fixed */}
      <div
        ref={button}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 z-[1000] pointer-events-auto"
      >
        <span
          onClick={() => setIsActive(!isActive)}
          className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full cursor-pointer flex items-center justify-center overflow-hidden group transition-colors duration-700 ease-in-out ${
            isActive ? "bg-card" : "bg-secondary"
          }`}
        >
          {isActive ? (
            <div className="w-6 sm:w-7 md:w-8 h-[2px] bg-white rounded-sm" />
          ) : (
            <div className="flex items-center gap-[3px] sm:gap-[4px] md:gap-[5px]">
              {/* Left Line with Hex Top */}
              <div className="relative flex flex-col items-center">
                <div className="hexagon" />
                <div className="w-[2px] h-6 sm:h-7 md:h-8 bg-white" />
              </div>
              {/* Middle Line */}
              <div className="w-[2px] h-8 sm:h-9 md:h-6 bg-white" />
              {/* Right Line with Hex Bottom */}
              <div className="relative flex flex-col items-center">
                <div className="w-[2px] h-6 sm:h-7 md:h-8 bg-white" />
                <div className="hexagon mt-1" />
              </div>
            </div>
          )}
        </span>
      </div>
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            onClick={() =>setIsActive(false)}
            className="fixed w-screen h-screen top-0 left-0 bg-black/20 z-[899] backdrop-blur-lg"
          />
        )}
      </AnimatePresence>
      {/* Navigation */}
      <AnimatePresence mode="wait">{isActive && <Nav />}</AnimatePresence>
    </>
  );
};

export default Header;
