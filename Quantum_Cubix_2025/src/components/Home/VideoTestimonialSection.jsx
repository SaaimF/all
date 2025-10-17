"use client";

import { useState } from "react";
import { motion, LayoutGroup } from "framer-motion";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const data = [
  {
    id: 1,
    title: "Experience the Lifestyle",
    subTitle: "450 Washington presents a year-round rooftop garden",
    description:
      "450 Washington offers residents a sweeping rooftop retreat perched 12 stories above Tribeca and the Hudson River. Learn More.",
    image: "/images/video-testimonail-bg.png",
    thumb: "/images/video-testimonial-bg-1.png",
  },
  {
    id: 2,
    title: "Inside New York's Finest",
    subTitle:
      "Take a look inside one of New York's most sought after communities",
    description:
      "This elegant community brings sophistication and comfort together like never before.",
    image: "/images/video-testimonail-bg.png",
    thumb: "/images/video-testimonial-bg-2.png",
  },
  {
    id: 3,
    title: "Timeless Interiors",
    subTitle:
      "One Bennett Park's custom designed interiors reflect timeless charm",
    description:
      "Interiors that speak of heritage and design excellence to make you feel at home instantly.",
    image: "/images/video-testimonail-bg.png",
    thumb: "/images/video-testimonial-bg-3.png",
  },
];

export default function VideoTestimonialSection() {
  const [selectedId, setSelectedId] = useState(1);

  return (
    <section className="relative bg-[#121212] text-white py-[120px] overflow-hidden">
      <Image
        src="/images/cubic-bg.png"
        alt="Background"
        fill
        className="object-cover opacity-20 "
      />
      <Image
        src="/images/globe_anim.png"
        width={950}
        height={500}
        alt="globe_anim"
        className="absolute -right-[400px] -bottom-[200px] blur-[8px]"
      />

      <LayoutGroup>
        <div className="container mx-auto">
          <motion.h2 layoutId="title" className="heading1 mb-10">
            Testimonials
          </motion.h2>

          {/* Desktop View */}
          <div className="hidden md:flex h-[30rem] w-full gap-2 px-4">
            {data.map((item) => {
              const isActive = item.id === selectedId;
              return (
                <motion.div
                  key={item.id}
                  layoutId={`card-${item.id}`}
                  onClick={() => setSelectedId(item.id)}
                  className={`relative flex h-full cursor-pointer overflow-hidden rounded-md transition-all duration-500 ${
                    isActive ? "flex-grow" : "w-64"
                  }`}
                  transition={{
                    ease: "easeInOut"
                  }}
                >
                  <Image
                    src={item.thumb}
                    alt={item.title}
                    fill
                    className={`object-cover transition duration-300 ${
                      !isActive ? "blur-xs mask-fade" : "blur-0"
                    }`}
                  />
                  {!isActive && (
                    <div className="absolute bottom-8 left-4 right-4">
                      <motion.p
                        layoutId={`desc-${item.id}`}
                        className="paragraph line-clamp-3"
                      >
                        {item.description}
                      </motion.p>
                    </div>
                  )}
                  {isActive && (
                    <>
                      <div className="absolute top-1/2 -translate-y-1/2 left-4 z-10 min-w-fit text-card md:bottom-8 md:left-8 max-w-1/2">
                        <motion.h2
                          layoutId={`title-${item.id}`}
                          className="heading2 uppercase mb-2"
                        >
                          {item.title}
                        </motion.h2>
                        <motion.p
                          layoutId={`subtitle-${item.id}`}
                          className="paragraph font-semibold text-white"
                        >
                          {item.subTitle}
                        </motion.p>
                        <motion.p
                          layoutId={`desc-${item.id}`}
                          className="paragraph"
                        >
                          {item.description}
                        </motion.p>
                      </div>
                      <motion.div
                        layoutId={`button-${item.id}`}
                        className="bg-secondary w-24 h-24 rounded-full z-10 flex items-center justify-center absolute bottom-8 left-8"
                      >
                        <div
                          className="bg-white w-4 h-8"
                          style={{
                            clipPath: "polygon(100% 50%, 0 0, 0 100%)",
                          }}
                        />
                      </motion.div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Mobile View */}
          <div className="md:hidden px-4">
            <Swiper
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              modules={[Pagination]}
            >
              {data.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="relative h-[26rem] rounded overflow-hidden">
                    <Image
                      src={item.thumb}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute bottom-8 left-4 right-4 z-10">
                      <motion.h2
                        layoutId={`title-${item.id}`}
                        className="heading2 uppercase mb-2"
                      >
                        {item.title}
                      </motion.h2>
                      <motion.p
                        layoutId={`subtitle-${item.id}`}
                        className="paragraph font-semibold text-white"
                      >
                        {item.subTitle}
                      </motion.p>
                      <motion.p
                        layoutId={`desc-${item.id}`}
                        className="paragraph"
                      >
                        {item.description}
                      </motion.p>
                      <motion.div
                        layoutId={`button-${item.id}`}
                        className="bg-secondary w-16 h-16 md:w-24 md:h-24 rounded-full z-10 flex items-center justify-center mt-12"
                      >
                        <div
                          className="bg-white w-3 h-5 md:w-4 md:h-8"
                          style={{
                            clipPath: "polygon(100% 50%, 0 0, 0 100%)",
                          }}
                        />
                      </motion.div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </LayoutGroup>
    </section>
  );
}
