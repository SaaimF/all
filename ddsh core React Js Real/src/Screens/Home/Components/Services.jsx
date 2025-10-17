import React, { useState } from "react";
import Container from "../../../Components/Container";
import { IMAGES } from "../../../Utils/images";
import { servicesData } from "../../../Utils/DummyData";
import ServiceProvidersCard from "../../../Components/ServicesProvider/ServiceProvideersCard";

const Services = () => {
  const [visibleCount, setVisibleCount] = useState(6);

  const handleToggle = () => {
    if (visibleCount === 6) {
      setVisibleCount(servicesData.length); // sab dikhao
    } else {
      setVisibleCount(6); // wapas 6 dikhao
    }
  };

  return (
    <div className="container mx-auto md:p-4 p-3">
      <div className="md:py-4 py-2 mt-4">
        <p className="mainheading text-white_color font-medium text-center">
          The Service We Provide For You
        </p>
      </div>

      {/* Services list */}
      <div>
        <ServiceProvidersCard services_data={servicesData.slice(0, visibleCount)} />
      </div>

      {/* Toggle button */}
      <div className="mx-auto w-fit">
        <button
          onClick={handleToggle}
          className="group w-fit relative cursor-pointer"
        >
          {/* Border animation */}
          <div className="border-b border-white absolute bottom-0 left-0 w-0 group-hover:w-full transition-all duration-300 ease-in-out"></div>

          <div className="flex items-center justify-center gap-2 px-2 py-1">
            {/* Arrow that slides in */}
            <span className="inline-block w-5 overflow-hidden transition-all duration-300 ease-in-out group-hover:mr-2">
              <img
                src={IMAGES.ARROWRIGHTICON}
                alt="arrow"
                className="translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out"
              />
            </span>

            <span className="text-white">
              {visibleCount === 6 ? "See More" : "See Less"}
            </span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Services;
