import React from 'react';
import Container from '../../Components/Container';
import { IMAGES } from '../../Utils/images';
import ServiceProvidersCard from '../../Components/ServicesProvider/ServiceProvideersCard';
import { servicesData } from '../../Utils/DummyData';

const Services = () => {
  return (
    <div className='container mx-auto md:p-6 p-3'>
      <div className="flex flex-col items-center justify-center">
        {/* Heading + Icon */}
        <div className="flex items-end md:gap-2 mt-4">
          <p className="mainheading text-white_color font-medium text-center">
            The Service We Provide For You
          </p>
          <img
            src={IMAGES.CROSSICON}
            alt="Decorative cross icon"
            width={28}
            height={28}
            className="md:w-[28px] w-[14px] h-[14px] md:h-[28px] object-contain"
          />
        </div>

        {/* Service Cards */}
        <ServiceProvidersCard services_data={servicesData} />
      </div>
    </div>
  );
};

export default Services;
