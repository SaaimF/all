"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { motion } from "framer-motion";
import CustomNav from "./CustomNav";

const CurrentReviewsSlider = ({ reviews, cardVariants }) => {
  // Duplicate if only 2 reviews for better Swiper behavior
  const adjustedReviews =
    reviews.length === 2 ? [...reviews, ...reviews] : reviews;

  return (
    <div className="flex">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        autoplay={reviews.length > 2 ? { delay: 5000 } : false}
        navigation={reviews.length > 1}
        className=""
      >
        <CustomNav/>
        {adjustedReviews.map((review, idx) => (
          <SwiperSlide key={idx} className="!pt-10">
            <motion.div
              variants={cardVariants}
              className={`${
                idx % 2 === 0 ? "bg-secondary" : "bg-primary"
              } max-w-2xl mx-auto rounded-3xl text-white shadow-lg px-6 py-8`}
            >
              {/* Content */}
              <div className="flex flex-col justify-between relative">
                {/* Rating */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1 text-white">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          xmlns="http://www.w3.org/2000/svg"
                          className={`w-5 h-5 ${
                            i < review.rating
                              ? "fill-current text-white"
                              : "text-white/30"
                          }`}
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.854 1.5 8.306L12 18.896l-7.436 4.57 1.5-8.306L0 9.306l8.332-1.151z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-white/80 font-medium">
                      {review.rating}.0 rating
                    </span>
                  </div>
                </div>
 
                <p
                  className="text-base leading-relaxed mb-6 overflow-y-auto h-[120px] [&::-webkit-scrollbar]:w-2 text-justify
                    [&::-webkit-scrollbar-track]:bg-white/20
                    [&::-webkit-scrollbar-thumb]:bg-white/60 
                    [&::-webkit-scrollbar-thumb]:rounded-2xl
                    [&::-webkit-scrollbar-track]:rounded-2xl px-1"
                >
                  {review.review}
                </p>

                {/* Name & Role */}
                <div className="border-t border-white/20 pt-4">
                  <h4 className="font-bold text-xl mb-1">{review.name}</h4>
                  <p className="text-sm text-white/80 font-medium text-justify">
                    {review.subCategory}
                  </p>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CurrentReviewsSlider;
