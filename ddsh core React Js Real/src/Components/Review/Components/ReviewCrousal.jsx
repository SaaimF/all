import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { allReviews } from "../../../Utils/DummyData";

// Star rating component
const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1 mb-3">
      {[...Array(5)].map((_, index) => (
        <svg
          key={index}
          className={`w-5 h-5 ${
            index < rating ? "text-yellow-400" : "text-gray-600"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

// Generate random avatar colors
const avatarColors = [
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-red-500",
  "bg-yellow-500",
  "bg-teal-500",
];

const getClientInitials = (clientName) => {
  const name = clientName.split(" @")[0];
  return name.substring(0, 2).toUpperCase();
};

const getAvatarColor = (id) => {
  return avatarColors[id % avatarColors.length];
};

const ReviewCrousal = () => {
  return (
    <div className="w-full relative">
      <Swiper
        slidesPerView={1}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        grabCursor={true}
        loop={true}
        spaceBetween={20}
        pagination={{
          clickable: true,
          el: ".swiper-custom-pagination",
        }}
        navigation={{
          nextEl: ".swiper-custom-next",
          prevEl: ".swiper-custom-prev",
        }}
        modules={[ Autoplay, Navigation]}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
      >
        {allReviews.map((review) => (
          <SwiperSlide key={review.id}>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 h-full flex flex-col min-h-[350px]">
              {/* Profile Section */}
              <div className="flex items-center mb-4">
                <div
                  className={`w-16 h-16 rounded-full ${getAvatarColor(
                    review.id
                  )} flex items-center justify-center text-white font-bold text-lg mr-4 flex-shrink-0`}
                >
                  {getClientInitials(review.client)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-white text-xl font-semibold truncate">
                    {review.client.split(" @")[0]}
                  </h3>
                  <p className="text-gray-400 text-sm truncate">
                    {review.location}
                  </p>
                </div>
              </div>

              {/* Star Rating */}
              <StarRating rating={review.rating} />

              {/* Review Text */}
              <div className="max-h-[70px] overflow-y-auto custom-scrollbar ">
                <p className="text-gray-300 text-sm leading-relaxed flex-1">
                  {review.review}
                </p>
              </div>

              {/* Project Info */}
              <div className="border-t border-gray-700 pt-4 mt-auto">
                <p className="text-white font-medium text-sm mb-1 truncate">
                  {review.project}
                </p>
                <p className="text-yellow-400 font-semibold text-sm mb-2">
                  {review.amount}
                </p>
                <p className="text-gray-500 text-xs">{review.timeAgo}</p>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1 mt-3">
                {review.technologies.slice(0, 3).map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="bg-gray-700 text-gray-300 px-2 py-1 rounded-full text-xs"
                  >
                    {tech}
                  </span>
                ))}
                {review.technologies.length > 3 && (
                  <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded-full text-xs">
                    +{review.technologies.length - 3}
                  </span>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination */}
      <div className="swiper-custom-pagination flex justify-center mt-8"></div>

      {/* Custom Navigation */}
      <div className="swiper-custom-prev sm:block absolute hidden -left-4 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer bg-gray-800 hover:bg-gray-700 rounded-full p-2 transition-colors">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </div>

      <div className="swiper-custom-next sm:block absolute hidden -right-4 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer bg-gray-800 hover:bg-gray-700 rounded-full p-2 transition-colors">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
};

export default ReviewCrousal;
