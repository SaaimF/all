"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useRef, useEffect, use } from "react";
import {
  FaCode,
  FaMobileAlt,
  FaBug,
  FaBullhorn,
  FaPencilRuler,
  FaPaintBrush,
  FaPlayCircle,
} from "react-icons/fa";
import { MdCancel } from "react-icons/md";

export const MorphingPopup = ({ isOpen, setIsOpen }) => {
  const popupRef = useRef(null);
  const params = usePathname();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      
      // Block scrolling when popup is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      
      // Restore scrolling when popup is closed
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const servicesLinks = [
    {
      icon: <FaCode className="text-secondary text-xl" />,
      title: "Website Development",
      path: "/services/web",
    },
    {
      icon: <FaMobileAlt className="text-secondary text-xl" />,
      title: "App Development",
      path: "/services/app",
    },
    {
      icon: <FaPaintBrush className="text-secondary text-xl" />,
      title: "Graphic Design",
      path: "/services/graphic-design",
    },
    {
      icon: <FaPencilRuler className="text-secondary text-xl" />,
      title: "Ui/Ux Design",
      path: "/services/ui-ux",
    },
    {
      icon: <FaPlayCircle className="text-secondary text-xl" />,
      title: "2D & 3D Animation",
      path: "/services/motion-design",
    },
    {
      icon: <FaBullhorn className="text-secondary text-xl" />,
      title: "Digital Marketing",
      path: "/services/digital-marketing",
    },
    {
      icon: <FaBug className="text-secondary text-xl" />,
      title: "Quality Assurance",
      path: "/services/qa",
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-white/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            ref={popupRef}
            className="bg-white rounded-xl p-6 shadow-xl w-[90%] max-w-sm"
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold mb-2">Services</h2>
              <motion.span
                onClick={() => setIsOpen(false)}
                className="cursor-pointer  transition-colors duration-300 ease-in-out transform hover:scale-105 hover:font-semibold "
              >
                <MdCancel color="#d62e49" size={24} />
              </motion.span>
            </div>
            <div className="bg-secondary h-[1px] w-full mb-4" />

            <div className="flex flex-col space-y-3">
              {servicesLinks.map((item, ind) =>
                params !== item.path ? (
                  <Link
                    key={ind}
                    href={item.path}
                    className={`flex items-center ${
                      params === item.path
                        ? `underline text-secondary font-bold`
                        : ``
                    } gap-3 text-[18px] transition-all duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:underline hover:text-secondary`}
                  >
                    <span>{item.icon}</span>
                    {item.title}
                  </Link>
                ) : (
                  <div
                    key={ind}
                    href={item.path}
                    className={`flex items-center ${
                      params === item.path
                        ? `underline text-secondary font-bold`
                        : ``
                    } gap-3 text-[18px] transition-all cursor-default duration-300 ease-in-out transform hover:scale-105 hover:font-semibold hover:underline hover:text-secondary`}
                  >
                    <span>{item.icon}</span>
                    {item.title}
                  </div>
                )
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
