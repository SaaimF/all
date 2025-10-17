import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CompaniesLogo from "./CompaniesLogo";
import { home_banner } from '../../../Utils/DummyData';
import Button from '../../../Components/Button';
import InquiryPopup from "../../../Components/InquiryPopup/InquiryPopup";

const FADE_DURATION = 1; // in seconds
const INTERVAL_TIME = 3000; // in milliseconds

const IntroBanner = () => {
  const [current, setCurrent] = useState(0);
  const [toggle, setToggle] = useState(false);
  const [isInquiryPopup, setIsInquiryPopup] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % home_banner.length);
    }, INTERVAL_TIME);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="relative w-full h-[45vh] md:h-[60vh] overflow-hidden">
        <motion.img
          key={current}
          src={home_banner[current]}
          alt={`banner-${current}`}
          className="absolute top-0 left-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_DURATION }}
        />

        {/* Overlay Content */}
        <div className="absolute top-0 flex items-center justify-center flex-col h-full left-0 right-0 bottom-0 mx-auto text-white text-center z-10 px-4 md:w-1/2 w-full">
          <h1 className="md:py-4 py-2 subheading font-bold  mx-auto">
            Elevate Your Brand in the Digital Realm
          </h1>
          <p className="text3 mx-auto">
            Crafting innovative digital solutions to boost your online presence,
            drive business growth, and connect you with your audience. Discover
            how our expertise can transform your vision into digital success.
          </p>
          <Button
            onPress={() => {
              setIsInquiryPopup(true);
              setToggle(false);
            }}
            btnname="Get Started"
            btnStyle="text2 bg-blue_color text-white_color border border-white_color hover:border-blue_color hover:bg-white_color hover:text-blue_color transition-colors duration-500 ease-in-out rounded-full px-3 md:px-6 py-2 md:py-3 mt-2 md:mt-10 mx-auto"
            divstyle="w-fit"
          />
        </div>
      </div>

      {/* Company Logos Section */}
      <div className="bg-dark_gray_color relative">
        <div className="md:w-[80%] w-[90%] mx-auto gray_color">
          <CompaniesLogo />
        </div>
      </div>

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

export default IntroBanner;
