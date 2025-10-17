import React from 'react';
import { IMAGES } from '../../../Utils/images';
import Button from '../../../Components/Button';
import { company_experiance } from '../../../Utils/DummyData';

const CeoFounder = () => {
  return (
    <div className="w-[80%] mx-auto md:py-10 py-5 grid grid-cols-1 md:grid-cols-2 md:gap-8 gap-4">

      {/* CEO Image */}
      <div>
        <img
          className="md:w-[300px] sm:w-[250px] mx-auto object-contain"
          src={IMAGES.CEO}
          alt="CEO"
          width={300}
          height={300}
        />
      </div>

      {/* Right Section */}
      <div>
        <Button
          btnname="CEO & Founder"
          btnStyle="text2 font-semibold text-blue_color border border-white_color md:px-4 px-2 py-1 md:py-2 rounded-full"
          disabled={true}
          divstyle="md:py-3 py-1"
        />

        {/* Name + Description */}
        <div>
          <h3 className="preheading font-semibold text-white_color">Asad Mehmood</h3>
          <p className="text3 text-[#A7A7A7]">
            From wireframing to prototyping, our creative UI/UX designers combine strategic thinking and creative expertise to deliver visually captivating designs. From wireframing to prototyping, our creative UI/UX designers combine strategic. From wireframing to prototyping,
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-start md:gap-4 gap-2 md:py-4 py-2">
          <img src={IMAGES.FACEBOOK} alt="Facebook" width={40} height={40} className="md:w-[40px] w-[20px]" />
          <img src={IMAGES.TWITER} alt="Twitter" width={40} height={40} className="md:w-[40px] w-[20px]" />
          <img src={IMAGES.LINKEDIN} alt="LinkedIn" width={40} height={40} className="md:w-[40px] w-[20px]" />
        </div>

        {/* Divider */}
        <div className="w-full bg-gray_color h-[2px]" />

        {/* Company Experience */}
        <div>
          <h4 className="subheading font-semibold text-white_color">Company Experience</h4>
          <p className="text3 text-[#A7A7A7]">
            From wireframing to prototyping, our creative UI/UX designers combine strategic thinking and creative expertise to deliver visually captivating designs. From wireframing to prototyping, our creative.
          </p>
        </div>

        {/* Experience List */}
        <ul className="flex flex-col md:gap-3 gap-2 py-4">
          {company_experiance.map((item, ind) => (
            <li key={ind} className="flex items-center md:gap-2 gap-1">
              <img
                src={item.icon}
                alt={`experience-icon-${ind}`}
                width={24}
                height={24}
                className="md:w-[24px] w-[12px] object-contain"
              />
              <span className="text3 text-[#A7A7A7]">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CeoFounder;
