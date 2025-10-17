import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { IMAGES } from "../../Utils/images"; // Adjust relative path based on your project structure
import { motion } from "framer-motion";

const WorkLaptop = ({ images, selectedTabs }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="relative w-full max-w-[800px] mx-auto overflow-visible">
      {/* Laptop Mockup */}
      <img
        src={IMAGES.MAC}
        alt="Laptop Mockup"
        className="w-[80%] mx-auto h-auto object-contain relative -z-10"
      />

      {/* Swiper inside the laptop screen */}
      <div className="absolute top-[5.2%] left-[23%] w-[54.6%] h-[72%] overflow-hidden rounded-[4px] z-0">
        <Swiper
          modules={[Navigation]}
          loop={true}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          className="h-full"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <motion.div
                key={selectedTabs + index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full h-full group"
              >
                <img
                  src={img}
                  alt={`Slide ${index}`}
                  className="w-full h-full object-cover object-top transition-all duration-[5s] ease-in-out group-hover:object-bottom"
                />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Navigation Buttons */}
      <div
        ref={prevRef}
        className="absolute top-[50%] md:-translate-y-12 -translate-y-6 -left-1 z-10 cursor-pointer text-white heading1 font-bold transition hover:scale-110"
      >
        ❮
      </div>
      <div
        ref={nextRef}
        className="absolute top-[50%] md:-translate-y-12 -translate-y-6 -right-1 z-10 cursor-pointer text-white heading1 font-bold transition hover:scale-110"
      >
        ❯
      </div>
    </div>
  );
};

export default WorkLaptop;
