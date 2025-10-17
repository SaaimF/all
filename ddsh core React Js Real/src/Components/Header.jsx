import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CiMenuFries } from "react-icons/ci";
import { IoCloseSharp } from "react-icons/io5";
import { IMAGES } from '../Utils/images';
import { nav_items } from '../Utils/DummyData';
import Button from "./Button";
import { motion } from "framer-motion";
import InquiryPopup from "./InquiryPopUp/InquiryPopUp";

const Header = () => {
  const location = useLocation();
  const [toggle, setToggle] = useState(false);
  const [isInquiryPopup, setIsInquiryPopup] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", toggle);
  }, [toggle]);

  useEffect(() => {
    document.body.style.overflow = isInquiryPopup ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isInquiryPopup]);

  const isActive = (path) => {
    const pathname = location.pathname;
    if (path === "/") return pathname === "/";
    if (path === "/services") {
      return (
        pathname.startsWith("/services") ||
        pathname.startsWith("/service-detail")
      );
    }
    return pathname.startsWith(path);
  };

  // ✅ Check if any item matches the current path
  const isActiveMatch = () =>
    nav_items.some((item) => isActive(item.path));

  return (
    <>
      <header className="w-full bg-background sticky top-0 z-50 shadow-md">
        <div className="container mx-auto py-4 px-4 space-x-5 flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <img
              src={IMAGES.LOGO}
              alt="Logo"
              width={141}
              height={50}
              className="xl:w-[141px] w-[100px] h-[50px] object-contain"
            />
          </Link>

          {/* Nav Items (Desktop) */}
          {/* <nav className="hidden md:block relative border border-white_color text-white_color xl:w-[50%] w-[70%] p-2 rounded-full bg-[#1e1e1e]">
            <ul className="flex items-center justify-between text-sm relative">
           
              {isActiveMatch() && (
                <motion.div
                  layout
                  layoutId="nav-active"
                  className="absolute h-full rounded-full bg-gray_color z-0"
                  style={{
                    width: `${100 / nav_items.length}%`,
                    left: `${
                      nav_items.findIndex((item) => isActive(item.path)) *
                      (100 / nav_items.length)
                    }%`,
                    top: 0,
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              {nav_items.map((item, ind) => (
                <li key={ind} className="relative z-10 px-3 py-2 w-full text-white text-sm text-center">
                  <Link to={item.path} className="block w-full">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav> */}

          {/* CTA Button */}
          <Button
            onPress={() => {
              setIsInquiryPopup(true);
              setToggle(false);
            }}
            btnname="Get Started"
            btnStyle="text-white_color text-sm md:text-base font-medium bg-gray_color py-3 px-6 rounded-full border border-gray_color hover:bg-blue_color hover:border-white transition-colors duration-300"
          />

          {/* Hamburger */}
          {/* <div onClick={() => setToggle(!toggle)} className="md:hidden block">
            {toggle ? (
              <IoCloseSharp size={30} className="text-white_color cursor-pointer" />
            ) : (
              <CiMenuFries size={30} className="text-white_color" />
            )}
          </div> */}
        </div>
      </header>

      {/* Mobile Navigation */}
      {/* <div
        className={`fixed top-0 left-0 right-0 w-full h-full bg-[#262626] z-40 transform transition-transform duration-500 ease-in-out ${
          toggle ? "translate-y-0" : "-translate-y-full"
        } flex flex-col items-center pt-24 gap-6`}
      >
        <ul className="flex flex-col gap-4 w-full items-center">
          {nav_items.map((item, ind) => (
            <li
              key={ind}
              onClick={() => setToggle(false)}
              className={`text2 w-[60%] text-center rounded-full py-2 px-4 transition-colors duration-300 ease-in-out ${
                isActive(item.path)
                  ? "bg-gray_color text-white"
                  : "text-white hover:bg-gray-700"
              }`}
            >
              <Link to={item.path}>{item.name}</Link>
            </li>
          ))}

          <Button
            onPress={() => {
              setIsInquiryPopup(true);
              setToggle(false);
            }}
            btnname="Get Started"
            btnStyle="text-white text-xs bg-gray_color py-2 px-6 rounded-full border border-gray_color hover:bg-blue_color hover:border-white transition-colors duration-300"
          />
        </ul>
      </div> */}

      {/* Inquiry Popup */}
      {isInquiryPopup && (
        <InquiryPopup
          isInquiryPopup={isInquiryPopup}
          setIsInquiryPopup={setIsInquiryPopup}
        />
      )}
    </>
  );
};

export default Header;
