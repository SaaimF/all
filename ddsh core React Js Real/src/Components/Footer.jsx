import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom"; // for internal routes
import { IMAGES } from "../Utils/images";
import { footerData } from "../Utils/DummyData";

const Footer = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <main className="container mx-auto p-6">
      {/* Main Footer Grid */}
      <div className="grid lg:grid-flow-col-dense grid-flow-row-dense-dense">
        {/* Logo and Description */}
        <div className="flex flex-col gap-6">
          <img
            src={IMAGES.LOGOF}
            alt="Footer Logo"
            width={197}
            height={60}
            className="md:w-[197px] w-[100px] object-contain"
          />
          <span className="text3 text-white_color">
            We are more than a digital agency
          </span>
        </div>

        {/* Contact Sections */}
        <div className="flex lg:flex-row flex-col lg:items-center justify-between">
          {footerData.map((item, index) => (
            <div key={index} className="grid-rows-2 lg:max-w-[18vw] lg:mx-auto">
              <h3 className="heading2 py-2 text-white_color font-semibold underline">
                {item.title}
              </h3>
              {item.items.map((data, idx) => (
                <span
                  key={idx}
                  className="flex items-center md:gap-4 gap-2 md:mb-4 mb-2"
                >
                  {data.icon && (
                    <img
                      src={data.icon}
                      alt={data.label}
                      width={20}
                      height={20}
                      className="md:w-[20px] w-[15px] object-contain"
                    />
                  )}

                  {data.path.startsWith("http") ? (
                    <a
                      href={data.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white_color hover:underline hover:text-blue_color font-medium mt-1 text-sm"
                    >
                      {data.label}
                    </a>
                  ) : (
                    <Link
                      to={data.path}
                      className="text-white_color font-medium mt-1 text-sm hover:underline hover:text-blue_color"
                    >
                      {data.label}
                    </Link>
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Divider and Bottom Links */}
      <div className="w-full border-t border-white_color flex flex-col md:flex-row items-center justify-between pt-6 mt-10 gap-4">
        <div className="flex flex-col md:flex-row md:gap-4 gap-2 items-center">
          <Link
            to="/privacy-policy"
            className="text2 text-white_color underline"
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms-and-conditions"
            className="text2 text-white_color underline"
          >
            Terms and Conditions
          </Link>
          <p className="text2 text-white_color underline">
            © 2023 DDSH. All rights reserved.
          </p>
        </div>

        {/* Social Icons */}
        <div className="grid grid-cols-4 gap-2">
          <a
            href="https://www.facebook.com/profile.php?id=61576430698175"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IMAGES.FB}
              alt="Facebook"
              width={40}
              height={40}
              className="md:w-[40px] w-[30px] cursor-pointer transition duration-300 hover:brightness-125 hover:scale-110"
            />
          </a>
          <a
            href="https://www.linkedin.com/company/devdesign-studiohub/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IMAGES.LINK}
              alt="LinkedIn"
              width={40}
              height={40}
              className="md:w-[40px] w-[30px] cursor-pointer transition duration-300 hover:brightness-125 hover:scale-110"
            />
          </a>
          <a
            href="https://www.instagram.com/devdesignstudiohub/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IMAGES.INSTA}
              alt="Instagram"
              width={40}
              height={40}
              className="md:w-[40px] w-[30px] cursor-pointer transition duration-300 hover:brightness-125 hover:scale-110"
            />
          </a>
          <a
            href="https://www.youtube.com/@DevDesignStudioHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={IMAGES.YT}
              alt="YouTube"
              width={40}
              height={40}
              className="md:w-[40px] w-[30px] cursor-pointer transition duration-300 hover:brightness-125 hover:scale-110"
            />
          </a>
        </div>
      </div>
    </main>
  );
};

export default Footer;
