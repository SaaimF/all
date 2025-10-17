import React from "react";
import { contact_us_data } from "../../../Utils/DummyData";
import { IMAGES } from "../../../Utils/images";
import Form from "./Form";
import { Link } from "react-router-dom"; // For internal routing

const ReachUsForm = () => {
  return (
    <div className="flex md:flex-row flex-col md:gap-6 gap-3 md:py-10 py-5">
      <div className="flex flex-col md:gap-6 gap-3 md:w-[80%] w-full">
        {contact_us_data.map((items, ind) => (
          <div
            key={ind}
            className="flex items-center justify-between bg-[#2C2C2C] text-white_color py-4 md:p-6 p-3 rounded-lg"
          >
            <div className="flex flex-col gap-1">
              <span className="text3">{items.title}</span>
              <a
                href={items.path}
                target="_blank"
                rel="noopener noreferrer"
                className="text2 text-white_color font-medium md:max-w-[20vw] max-w-[70vw]"
              >
                <span className="text2 font-semibold">{items.des}</span>
              </a>
            </div>

            <div className="cursor-pointer">
              <a href={items.path} target="_blank" rel="noopener noreferrer">
                <img
                  src={items.icon}
                  alt={`icon-${ind}`}
                  width={50}
                  height={50}
                  className="object-contain md:w-[50px] w-[30px]"
                />
              </a>
            </div>
          </div>
        ))}

        {/* <div className="flex items-center justify-start md:gap-4 gap-2 md:py-4 py-2">
          <a
            href="https://www.facebook.com/profile.php?id=61576430698175"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IMAGES.FACEBOOK}
              alt="facebook"
              width={60}
              height={60}
              className="md:w-[60px] w-[30px] object-contain cursor-pointer"
            />
          </a>

          <a
            href="https://www.linkedin.com/company/devdesign-studiohub/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IMAGES.LINKEDIN}
              alt="linkedin"
              width={60}
              height={60}
              className="md:w-[60px] w-[30px] object-contain cursor-pointer"
            />
          </a>

          <a
            href="https://www.instagram.com/devdesignstudiohub/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IMAGES.INSTAGRAM}
              alt="instagram"
              width={60}
              height={60}
              className="md:w-[60px] w-[30px] object-contain cursor-pointer"
            />
          </a>

          <a
            href="https://www.youtube.com/@DevDesignStudioHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IMAGES.YOUTUBE}
              alt="instagram"
              width={60}
              height={60}
              className="md:w-[60px] w-[30px] object-contain cursor-pointer"
            />
          </a>
        </div> */}

      </div>

      {/* ===================== Contact Form ======================== */}
      <div className="w-full">
        <Form />
      </div>
    </div>
  );
};

export default ReachUsForm;
