import React from "react";
import { useNavigate } from "react-router-dom";
import { IMAGES } from "../../../Utils/images"; // Adjust path if needed
import Button from "../../../Components/Button";
import ReachUsForm from "../../ContactUs/Components/ReachUsForm";

const GreatTogather = () => {
  const navigate = useNavigate();

  const handleInquiryClick = () => {
    navigate("/contact");
  };

  return (
    <div
      className="bg-no-repeat bg-cover bg-center mb-4 rounded-[50px]"
      style={{
        backgroundImage: `url('${IMAGES.INQUIRYBG}')`,
      }}
    >
      {/* <div className="w-[90%] md:w-[80%] mx-auto text-white_color py-14 text-center">
        <h3 className="mainheading font-semibold">
          Let's Create Something Great Together
        </h3>
        <p className="text2 mx-auto mt-2 md:mt-4 w-[80%] md:w-[60%]">
          Get in touch today and start your digital journey with Dev Design
          Studiohub.
        </p>

        <div className="flex justify-center mt-4">
          <Button
            onPress={handleInquiryClick}
            btnname="Make Inquiry"
            btnStyle="text2 text-black bg-blue_color hover:bg-white_color border border-white_color md:px-14 px-7 py-2 md:py-3 rounded-full transition-all duration-300 ease-in-out"
            divstyle="py-2"
          />
        </div>
      </div> */}
      <div className="container mx-auto">
        <h4 className="text-white_color text-center sm:pt-6 pt-3 md:text-4xl text-2xl font-bold" >Contact Us</h4>
        <ReachUsForm />
      </div>
    </div>
  );
};

export default GreatTogather;
