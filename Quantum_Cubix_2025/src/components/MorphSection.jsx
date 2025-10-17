"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBug,
  FaBullhorn,
  FaCode,
  FaMobileAlt,
  FaPaintBrush,
  FaPencilRuler,
  FaPlayCircle,
} from "react-icons/fa";

const navItems = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  {
    title: "Services",
    href: "#",
    children: [
      {
        title: "Website Development",
        href: "/services/web",
        icon: <FaCode className="text-secondary text-xl" />,
      },
      {
        title: "App Development",
        href: "/services/app",
        icon: <FaMobileAlt className="text-secondary text-xl" />,
      },
      {
        title: "Graphic Design",
        href: "/services/graphic-design",
        icon: <FaPaintBrush className="text-secondary text-xl" />,
      },
      {
        title: "UI/UX Design",
        href: "/services/ui-ux",
        icon: <FaPencilRuler className="text-secondary text-xl" />,
      },
      {
        title: "2D & 3D Animation",
        href: "/services/motion-design",
        icon: <FaPlayCircle className="text-secondary text-xl" />,
      },
      {
        title: "Digital Marketing",
        href: "/services/digital-marketing",
        icon: <FaBullhorn className="text-secondary text-xl" />,
      },
      {
        title: "Quality Assurance",
        href: "/services/qa",
        icon: <FaBug className="text-secondary text-xl" />,
      },
    ],
  },
  { title: "Blogs", href: "/blogs" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Contact", href: "/contact" },
];

export default function MorphSection() {
  const morphRef = useRef(null);
  const tl = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [isServicesModalOpen, setIsServicesModalOpen] = useState(false);

  useEffect(() => {
    if (!morphRef.current) return;

    tl.current = gsap.timeline({ paused: true });

    tl.current.to(morphRef.current, {
      keyframes: [
        {
          attr: {
            d: "M0 433.5V0H1920V577.5C1920 577.5 1818.18 256.5 1680.9 256.5C1509.29 256.5 1339.5 474.39 1032 474.39C724.5 474.39 695.5 274.5 442 274.5C239.2 274.5 0 433.5 0 433.5Z",
          },
          duration: 0.8,
        },
        {
          attr: {
            d: "M0 433.5V0H1920V577.5C1920 577.5 1818.18 642 1680.9 642C1509.29 642 1339.5 331.5 1032 331.5C724.5 331.5 695.5 511 442 511C239.2 511 0 433.5 0 433.5Z",
          },
          duration: 0.8,
        },
        {
          attr: {
            d: "M0 540V0H1920V540C1920 540 1818.18 541 1680.9 541C1509.29 541 1611 540 1303.5 540C996 540 811 539 557.5 539C354.7 539 0 540 0 540Z",
          },
          duration: 0.8,
        },
      ],
      ease: "power1.inOut",
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (tl.current) {
        tl.current.reverse();
        setIsOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    if (!tl.current) return;
    if (!isOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (!tl.current) return;
    tl.current.reverse();
    setIsOpen(false);
    setIsServicesModalOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (isServicesModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // cleanup (safety)
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isServicesModalOpen]);
  return (
    <>
      {/* Logo */}
      <div className="logo fixed top-5 left-5 z-[1001] flex justify-center items-center gap-2">
        <Image
          width={70}
          height={70}
          src={"/images/logo.png"}
          alt="Quantum Qubix"
        />
        <h1 className="font-tunnels text-secondary hidden lg:block text-[2rem] tracking-wide">Quantum Cubix</h1>
      </div>

      {/* Nav Items */}
      <motion.div
        initial={{ y: "-150px", opacity: 0 }}
        animate={{ y: isOpen ? "0px" : "-150px", opacity: isOpen ? 1 : 0 }}
        exit={{ y: "-150px", opacity: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="flex fixed top-0 container z-[1001] left-1/2 -translate-x-1/2 h-20 justify-between items-center pt-30 flex-col md:flex-row"
      >
        {navItems.map((navItem, idx) => (
          <motion.div
            key={idx}
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="relative flex gap-2 justify-end items-baseline cursor-pointer group"
          >
            {/* Services ko ab modal trigger banaya */}
            {navItem.title === "Services" ? (
              <motion.span
                whileHover={{color: pathname ? "#D62349" : "#1E2939"}}
                onClick={() => setIsServicesModalOpen(true)}
                className="font-tunnels text-6xl md:text-[4vw] font-bold cursor-pointer"
                style={{
                  color: pathname === navItem.href ? "#D62349" : "#1E2939",
                }}
              >
                {navItem.title}
              </motion.span>
            ) : (
              <Link href={navItem.href}>
                <motion.span
                  variants={{
                    rest: {
                      color: pathname === navItem.href ? "#D62349" : "#1E2939",
                    },
                    hover: { color: "#D62349" },
                  }}
                  transition={{ duration: 0.3 }}
                  className="font-tunnels font-bold text-6xl md:text-[4vw]"
                >
                  {navItem.title}
                </motion.span>
              </Link>
            )}

            {/* SVG */}
            <motion.svg
              variants={{
                rest: { x: 0, opacity: 1 },
                hover: {
                  x: -100,
                  opacity: 0,
                  transition: { duration: 0.6, ease: "easeInOut" },
                },
              }}
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="20"
              viewBox="0 0 21 24"
              fill="none"
            >
              <path
                d="M21 18.0013V5.99872L10.5026 0L0 5.99872V18.0013L10.5026 24L21 18.0013Z"
                fill="#D62349"
              />
            </motion.svg>
          </motion.div>
        ))}
      </motion.div>

      {/* Services Modal */}
      {isServicesModalOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 backdrop-blur-2xl">
          <div className="bg-white rounded-xl shadow-xl p-6 w-[90%] md:w-[600px] max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Our Services</h2>
              <button
                onClick={() => setIsServicesModalOpen(false)}
                className="text-gray-500 hover:text-[#D62349] text-lg"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {navItems
                .find((n) => n.title === "Services")
                ?.children.map((service, i) => (
                  <Link
                    key={i}
                    href={service.href}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition"
                    onClick={() => setIsServicesModalOpen(false)}
                  >
                    <span>{service.icon}</span>
                    <span className="text-sm font-medium text-gray-700">
                      {service.title}
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <div className="fixed top-8 right-8 sm:top-10 sm:right-10 md:top-8 md:right-8 z-[1001] pointer-events-auto">
        <span
          onClick={handleClick}
          className={`w-16 h-16 sm:w-20 sm:h-20 md:w-20 md:h-20 relative -top-5 -right-3 rounded-full cursor-pointer flex items-center justify-center overflow-hidden group transition-colors duration-700 ease-in-out ${
            isOpen ? "bg-card" : "bg-secondary"
          }`}
        >
          <div
            className={`flex items-center gap-[3px] sm:gap-[4px] md:gap-[5px]`}
          >
            <div className="relative flex flex-col items-center">
              <div className="hexagon" />
              <motion.div
                initial={{ height: "2rem" }}
                animate={{ height: isOpen ? "0rem" : "2rem" }}
                className="w-[2px] h-6 sm:h-7 md:h-8 bg-white"
              />
            </div>
            <motion.div
              initial={{ height: "1rem" }}
              animate={{
                height: "1rem",
                rotate: isOpen ? "90deg" : "0deg",
              }}
              className="w-[2px] h-8 sm:h-9 md:h-6 bg-white"
            />
            <div className="relative flex flex-col items-center">
              <motion.div
                initial={{ height: "2rem" }}
                animate={{ height: isOpen ? "0rem" : "2rem" }}
                className="w-[2px] h-6 sm:h-7 md:h-8 bg-white"
              />
              <div className="hexagon " />
            </div>
          </div>
        </span>
      </div>

      {/* Morph SVG */}
      <motion.svg
        initial={{ y: "-10px" }}
        animate={{ y: isOpen ? "0px" : "-10px" }}
        exit={{ y: "-10px" }}
        id="morph"
        width="100%"
        height="60%"
        viewBox="0 0 1920 1080"
        fill="none"
        preserveAspectRatio="none"
        className="fixed top-0 left-0 z-[1000] flex justify-center items-center h-[200%] md:h-[60%] pointer-events-none"
      >
        <path
          ref={morphRef}
          d="M0 2V0H1920V2C1920 2 1818.18 1 1680.9 1C1509.29 1 1611 2 1303.5 2C996 2 811 1 557.5 1C354.7 1 0 2 0 2Z"
          fill="#fff"
        />
      </motion.svg>
    </>
  );
}
