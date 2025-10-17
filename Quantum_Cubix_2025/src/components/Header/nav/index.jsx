"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "./Link";
import Curve from "./Curve";
import { menuSlide } from "../animation";
import { MorphingPopup } from "../MorphingPopup";

const navItems = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Services", href: null },
  { title: "Blogs", href: "/blogs" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Contact", href: "/contact" },
];

const Nav = () => {
  const pathname = usePathname();
  const [selectedIndicator, setSelectedIndicator] = useState(pathname);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="">
     
      <motion.div
        variants={menuSlide}
        initial="initial"
        animate="enter"
        exit="exit"
        className="fixed top-0 right-0 max-h-max w-full bg-gradient-to-br from-white via-gray-50 to-gray-100 text-primary z-[900] pointer-events-auto shadow-2xl overflow-hidden"
      >
        {/* Simple Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100"></div>
        
        {/* Subtle Brand Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        
        {/* Simple Dot Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.15)_1px,transparent_0)] bg-[size:20px_20px]"></div>
        </div>
        <motion.div className="relative z-10 h-full flex flex-col justify-between px-4 py-[100px] box-border container mx-auto">
          <div
            onMouseLeave={() => {
              setSelectedIndicator(pathname);
            }}
          >
            <div className="grid xl:grid-cols-6 sm:grid-cols-2 lg:grid-cols-5 gap-1.5 md:gap-3 place-items-center text-[20px] sm:text-4xl ">
              {navItems.map((data, index) =>
                data.href ? (
                  <Link
                    className="cursor-pointer"
                    key={index}
                    data={{ ...data, index }}
                    isActive={selectedIndicator === data.href}
                    setSelectedIndicator={setSelectedIndicator}
                    onClick={() => {
                      setSelectedIndicator(data.href);
                    }}
                  />
                ) : !data.href ? (
                  <p
                    key={index}
                    className={`text-justify ${
                      pathname.slice(1, 9) === `${data?.title.toLowerCase()}`
                        ? `text-secondary`
                        : ``
                    } cursor-pointer text-primary font-bold no-underline uppercase`}
                    onClick={() => setIsOpen(true)}
                  >
                    {data.title}
                  </p>
                ) : (
                  ""
                )
              )}
            </div>

            {isOpen && <MorphingPopup isOpen={isOpen} setIsOpen={setIsOpen} />}
          </div>
        </motion.div>

        <Curve />
      </motion.div>
    </div>
  );
};

export default Nav;
