"use client";

import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Custom styles for responsive navigation
const customStyles = `
  .swiper-button-next,
  .swiper-button-prev {
    color: white !important;
    background: rgba(255, 255, 255, 0.2) !important;
    backdrop-filter: blur(10px) !important;
    border-radius: 50% !important;
    width: 40px !important;
    height: 40px !important;
    margin-top: 0 !important;
    transition: all 0.3s ease !important;
  }
  
  .swiper-button-next:hover,
  .swiper-button-prev:hover {
    background: rgba(255, 255, 255, 0.3) !important;
    transform: scale(1.1) !important;
  }
  
  .swiper-button-next:after,
  .swiper-button-prev:after {
    font-size: 16px !important;
    font-weight: bold !important;
  }
  
  .swiper-pagination {
    bottom: 20px !important;
  }
  
  .swiper-pagination-bullet {
    background: rgba(255, 255, 255, 0.5) !important;
    opacity: 1 !important;
    width: 12px !important;
    height: 12px !important;
    margin: 0 6px !important;
    transition: all 0.3s ease !important;
  }
  
  .swiper-pagination-bullet-active {
    background: white !important;
    transform: scale(1.2) !important;
  }
  
  @media (max-width: 640px) {
    .swiper-button-next,
    .swiper-button-prev {
      display: none !important;
    }
    
    .swiper-pagination {
      bottom: 10px !important;
    }
    
    .swiper-pagination-bullet {
      width: 10px !important;
      height: 10px !important;
      margin: 0 4px !important;
    }
  }
  
  @media (min-width: 640px) {
    .swiper-button-next,
    .swiper-button-prev {
      width: 50px !important;
      height: 50px !important;
    }
    
    .swiper-button-next:after,
    .swiper-button-prev:after {
      font-size: 20px !important;
    }
  }
`;

// Inject custom styles
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = customStyles;
  document.head.appendChild(styleSheet);
}

export default function Panorama3D({ images = [] }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0); // 👈 Swiper active index track karne ke liye

  const slides =
    images && images?.length
      ? images
      : [
          "/images/Web Portfolio-1.png",
          "/images/Web Portfolio-2.png",
          "/images/Web Portfolio-3.png",
          "/images/Web Portfolio-4.png",
          "/images/Web Portfolio-5.png",
          "/images/Web Portfolio-6.png",
          "/images/Web Portfolio-7.png",
          "/images/Web Portfolio-8.png",
          "/images/Web Portfolio-9.png",
          "/images/Web Portfolio-10.png",
          "/images/App Portfolio-1.png",
          "/images/App Portfolio-2.png",
          "/images/App Portfolio-3.png",
          "/images/App Portfolio-4.png",
          "/images/App Portfolio-5.png",
          "/images/App Portfolio-6.png",
          "/images/Graphic Design-1.png",
          "/images/Graphic Design-2.png",
          "/images/Graphic Design-3.png",
          "/images/Graphic Design-4.png",
          "/images/Graphic Design-5.png",
          "/images/Graphic Design-6.png",
          "/images/Graphic Design-7.png",
          "/images/Graphic Design-8.png",
          "/images/Graphic Design-9.png",
        ];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (selectedImageIndex === null) return;

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          setSelectedImageIndex((prev) =>
            prev > 0 ? prev - 1 : slides.length - 1
          );
          break;
        case "ArrowRight":
          event.preventDefault();
          setSelectedImageIndex((prev) =>
            prev < slides.length - 1 ? prev + 1 : 0
          );
          break;
        case "Escape":
          event.preventDefault();
          setSelectedImageIndex(null);
          break;
      }
    };

    if (selectedImageIndex !== null) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedImageIndex, slides.length]);

  const handlePrevious = () => {
    setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  return (
    <>
      <Swiper
        modules={[Autoplay, EffectCoverflow, Navigation, Pagination]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        coverflowEffect={{
          rotate: 100,
          stretch: 0,
          depth: 0,
          modifier: 0.5,
          scale: 0.8,
          slideShadows: true,
        }}
        breakpoints={{
          768: {
            slidesPerView: 2,
            spaceBetween: 25,
          },
          1024: {
            slidesPerView: 2.5,
            spaceBetween: 30,
          },
          1280: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        }}
        pagination={false} // 👈 default bullets off
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)} // 👈 track active slide
        className="w-full !py-20 sm:!py-32 md:!py-40 !scale-95 md:!scale-100"
      >
        {slides.map((src, i) => (
          <SwiperSlide
            key={i}
            className="w-full cursor-pointer !h-[250px] sm:!h-[300px] md:!h-[350px] lg:!h-[400px]"
            onClick={() => setSelectedImageIndex(i)}
          >
            <Image
              src={src}
              alt={`panorama-${i}`}
              width={800}
              height={600}
              className="rounded-xl object-cover shadow-lg w-full h-full"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="flex justify-center space-x-3 mt-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${
              activeIndex % 5 === i ? "bg-secondary scale-125" : "bg-gray-400/70"
            }`}
          />
        ))}
      </div>
      {/* Lightbox / Zoomed Preview */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[999999999999999999999999] p-4"
            onClick={() => setSelectedImageIndex(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close Icon */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex(null);
              }}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-colors"
            >
              <svg
                className="w-4 h-4 sm:w-6 sm:h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Navigation Arrows - Hidden on mobile, visible on tablet and up */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
              className="hidden sm:block absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-colors"
            >
              <svg
                className="w-4 h-4 sm:w-6 sm:h-6 text-white"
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
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="hidden sm:block absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-colors"
            >
              <svg
                className="w-4 h-4 sm:w-6 sm:h-6 text-white"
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
            </button>

            {/* Image Counter */}
            <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-10 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 text-white text-xs sm:text-sm">
              {selectedImageIndex + 1} / {slides.length}
            </div>

            {/* Mobile Navigation - Swipe indicators */}
            <div className="sm:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevious();
                }}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-colors"
              >
                <svg
                  className="w-4 h-4 text-white"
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
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-colors"
              >
                <svg
                  className="w-4 h-4 text-white"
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
              </button>
            </div>

            <motion.img
              src={slides[selectedImageIndex]}
              alt="zoomed"
              className="rounded-xl max-h-[85vh] sm:max-h-[90vh] max-w-full sm:max-w-5xl w-full object-contain shadow-2xl"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
