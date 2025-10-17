"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import { serviceSliderImages } from "@/utils/demoData";

export default function ServiceSlider() {
  return (
    <div className="w-full container mx-auto py-20 px-4">
      <Swiper
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true, dynamicBullets: true }}
        modules={[Pagination, Autoplay]}
        breakpoints={{
          320: { slidesPerView: 1 , spaceBetween: 10},
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {serviceSliderImages.map((src, idx) => (
          <SwiperSlide key={idx} className="flex justify-center items-center mb-8 ">
            <div className="w-full max-w-[300px] h-[500px] mx-auto relative rounded-xl overflow-hidden">
              <Image
                src={src}
                alt={`slide-${idx}`}
                fill
                className="object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
