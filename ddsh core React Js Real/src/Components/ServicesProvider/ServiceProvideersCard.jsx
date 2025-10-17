import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom"; // ✅ Changed import

const ServiceProvidersCard = ({ services_data }) => {
  return (
    <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 md:p-4 md:py-12 py-6">
      {services_data.map((item, index) => (
        <Link
          to={`/service-detail/${item.slug}`} // ✅ Changed from href to to
          key={index}
          className="relative group flex flex-col items-center p-6 min-h-[300px] rounded-lg border-2 border-[#097bdf] bg-transparent text-white overflow-hidden shadow-lg cursor-pointer transition-all duration-500 ease-in-out hover:shadow-[#62DED540]"
        >
          {/* Icon */}
          <img
            src={item.icon}
            alt={item.title}
            width={90}
            height={90}
            className="w-[60px] sm:w-[70px] md:w-[80px] lg:w-[90px] h-[90px] object-contain transition-transform duration-700 ease-in-out group-hover:-translate-y-[120%]"
          />

          {/* Title + Description */}
          <div className="text-center transition-transform duration-500 ease-in-out group-hover:-translate-y-[50%]">
            <h4 className="text-lg font-semibold line-clamp-1">
              {item.cardTitle}
            </h4>
            <p className="text-sm sm:text-base mt-1 text-white/70 font-light line-clamp-3">
              {item.description}
            </p>
          </div>

          {/* Learn More Link */}
          <span className="flex items-center gap-2 text-[#097bdf] mt-4 opacity-0 transform translate-y-full group-hover:translate-y-[-160%] group-hover:opacity-100 transition-all duration-700 ease-in-out">
            <span className="font-medium">Learn More</span>
            <FaArrowRightLong size={20} />
          </span>

          {/* Hover Overlay */}
          <div className="absolute bottom-0 left-0 w-full h-full bg-[#5e5e5e75] rounded-md -z-10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
        </Link>
      ))}
    </main>
  );
};

export default ServiceProvidersCard;
