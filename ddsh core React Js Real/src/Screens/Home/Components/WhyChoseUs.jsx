import React from "react";
import Container from "../../../Components/Container";
import { why_choose_us } from "../../../Utils/DummyData";
import { IMAGES } from "../../../Utils/images";

const WhyChoseUs = () => {
  return (
    <div className="container md:p-6 p-3 mx-auto">
      <main className="grid grid-cols-1 md:grid-cols-2 md:gap-8 gap-4">
        <div className="md:sticky relative md:top-10 top-0 h-fit space-y-6">
          <p className="mainheading text-white_color font-semibold text-center md:text-left">
            Why Our Clients Choose Us
          </p>

          {why_choose_us.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 md:gap-6 rounded-xl p-4 md:p-6"
            >
              <div className="flex-shrink-0">
                <img
                  className="md:w-[80px] w-[50px] object-contain"
                  src={item.icon}
                  alt={`Icon ${index}`}
                  width={80}
                  height={50}
                />
              </div>

              <div className="flex flex-col space-y-1">
                <h3 className="text1 font-semibold text-white">{item.title}</h3>
                <p className="text2 text-gray-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div>
          <img
            src={IMAGES.AGENCY}
            alt="Agency"
            width={580}
            height={290}
            className="md:w-[580px] sm:w-[290px] mx-auto object-contain"
          />
        </div>
      </main>
    </div>
  );
};

export default WhyChoseUs;
