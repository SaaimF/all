import React, { useState } from "react";
import TimelineSection from "./TimelineSection";
import { Link } from "react-router-dom";
import DesgineSection from "../Components/ServiceDet/DesgineSection";
import Review from "../Components/Review/Review";
import { IMAGES } from "../Utils/images";
import InquiryPopup from "../Components/InquiryPopUp/InquiryPopUp";

const ServiceDetail = ({ service }) => {
  const [isInquiryPopup, setInquiryPopup] = useState(false);

  return (
    <>
      <div
        className="flex flex-col items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.SERVICEDETAILBG})` }}
      >
        <div className="m-auto flex flex-col md:flex-row items-center justify-between max-w-[1440px] md:gap-4 p-4">
          <div className="flex flex-col items-left justify-center p-4 rounded-lg w-full md:w-[40%]">
            <h1 className="subheading font-bold text-white">
              {service.title.split(/(\[.*?\])/g).map((part, index) =>
                part.startsWith("[") && part.endsWith("]") ? (
                  <span
                    key={index}
                    className="bg-gradient-to-r from-[#097BDF] to-[#039FB7] bg-clip-text text-transparent"
                  >
                    {part.replace(/\[|\]/g, "")}
                  </span>
                ) : (
                  part
                )
              )}
            </h1>

            <p className="text-white mt-4 mb-4">{service.description}</p>
            <Link to="/contact">
              <button className="text-white_color bg-gray_color px-6 rounded-lg w-max py-3 hover:bg-white hover:text-gray_color transition-colors duration-300 ease-in-out">
                {service.ctaText}
              </button>
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center rounded-lg w-full md:w-1/2 md:p-20">
            <img src={service.image} alt="service detail" />
          </div>
        </div>
      </div>

      <div
        className="bg-cover bg-center md:p-16"
        style={{ backgroundImage: `url(${IMAGES.SERVICEDETAILBGTWO})` }}
      >
        <DesgineSection service={service} />
      </div>

      <div className="mx-auto max-w-screen-lg p-4 text-white mt-10 text-center">
        <h2 className="text-5xl font-bold">Our Workflow</h2>
      </div>

      <TimelineSection steps={service.steps} />

      <Review />

      {isInquiryPopup && (
        <InquiryPopup
          isInquiryPopup={isInquiryPopup}
          setIsInquiryPopup={setInquiryPopup}
        />
      )}
    </>
  );
};

export default ServiceDetail;
