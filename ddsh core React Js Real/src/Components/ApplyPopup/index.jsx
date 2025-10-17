import React, { useEffect } from "react";
import { motion } from "framer-motion";
import LefSection from "./LefSection";
import RightSection from "./RightSection";
import { FaX } from "react-icons/fa6";

const popupVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeInOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -30,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 0.7 },
  exit: { opacity: 0 },
};

const ApplyPopUp = ({ onClose, jobId }) => {
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-40 bg-black backdrop-blur-sm"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      />

      {/* Modal Wrapper */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center"
        variants={popupVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div
          className="relative lg:w-[70%] md:w-[90%] w-full h-[95vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            className="bg-white text-secondaryColor absolute -top-5 -right-5 size-10 p-3 rounded-full hover:bg-gray-200 transition-colors duration-200 z-50 shadow-xl"
            onClick={onClose}
          >
            <FaX />
          </button>

          <div className="text-white bg-gray-800 rounded-xl shadow-lg overflow-y-auto h-full p-6 md:p-10">
            <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-4">
              <LefSection />
              <RightSection jobId={jobId} />
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ApplyPopUp;
