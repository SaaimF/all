"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const Panorama = ({ image }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const pathname = usePathname(); // ✅ listen route change

  useEffect(() => {
    let startX = 0;
    let endX = 0;
    let intervalId;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://panorama-slider.uiinitiative.com/assets/index.c1d53924.css";
    document.head.appendChild(link);

    const preloadLink = document.createElement("link");
    preloadLink.rel = "modulepreload";
    preloadLink.href =
      "https://panorama-slider.uiinitiative.com/assets/vendor.dba6b2d2.js";
    document.head.appendChild(preloadLink);

    const script = document.createElement("script");
    script.type = "module";
    script.crossOrigin = "anonymous";
    script.src =
      "https://panorama-slider.uiinitiative.com/assets/index.d2ce9dca.js";

    script.onload = () => {
      const checkSwiperReady = setInterval(() => {
        const swiperEl = document.querySelector(".swiper")?.swiper;

        if (swiperEl) {
          swiperEl.params.slidesPerView = window.innerWidth >= 768 ? 2 : 1.2;
          swiperEl.params.centeredSlides = true;
          swiperEl.params.loop = true;
          swiperEl.params.allowTouchMove = false;
          swiperEl.update();

          // ✅ Auto slide
          intervalId = setInterval(() => {
            swiperEl.slideNext();
          }, 5000);

          // ✅ Manual swipe
          const container = document.querySelector(".swiper");

          const handleTouchStart = (e) => {
            startX = e.touches[0].clientX;
          };

          const handleTouchMove = (e) => {
            endX = e.touches[0].clientX;
          };

          const handleTouchEnd = () => {
            const diff = startX - endX;
            if (Math.abs(diff) > 50) {
              if (diff > 0) swiperEl.slideNext();
              else swiperEl.slidePrev();
            }
          };

          container.addEventListener("touchstart", handleTouchStart);
          container.addEventListener("touchmove", handleTouchMove);
          container.addEventListener("touchend", handleTouchEnd);

          clearInterval(checkSwiperReady);
        }
      }, 100);
    };

    document.body.appendChild(script);

    return () => {
      // ✅ Cleanup
      // document.head.removeChild(link);
      // document.head.removeChild(preloadLink);
      // document.body.removeChild(script);
      clearInterval(intervalId);
    };
  }, [pathname]); // ✅ Re-run jab bhi route change hoga

  const images = [
    "/images/portfolio1.png",
    "/images/portfolio2.png",
    "/images/portfolio3.png",
    "/images/portfolio4.png",
    "/images/portfolio5.png",
    "/images/portfolio6.png",
    "/images/portfolio7.png",
    "/images/portfolio10.png",
    "/images/portfolio11.png",
    "/images/portfolio12.png",
    "/images/portfolio13.png",
    "/images/portfolio14.png",
    "/images/portfolio15.png",
    "/images/portfolio16.png",
    "/images/portfolio17.png",
    "/images/portfolio18.png",
    "/images/portfolio19.png",
    "/images/portfolio20.png",
    "/images/portfolio21.png",
    "/images/graphics1.png",
  ];

  const allImages = image || images;

  return (
    <>
      {/* Panorama Slider */}
      <div className="panorama-slider space-y-5 relative" style={{ padding: 0 }}>
        <div className="swiper">
          <div className="swiper-wrapper">
            {allImages?.map((imgSrc, index) => (
              <div
                key={index}
                className="swiper-slide select-none cursor-pointer relative"
                onClick={() => setSelectedImage(imgSrc)}
              >
                <Image
                  width={900}
                  height={800}
                  className="slide-image cursor-pointer rounded-lg !object-contain !object-center !h-full aspect-square"
                  src={imgSrc}
                  alt={`slide-${index}`}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="swiper-pagination absolute bottom-0"></div>
      </div>

      {/* Popup with Zoom Animation */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50"
            onClick={() => setSelectedImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selectedImage}
              alt="Selected"
              className="rounded-xl object-contain max-w-5xl max-h-[90vh] shadow-2xl w-full"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Panorama;
