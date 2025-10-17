import {
  RxCrop, // For 3D Modeling
  RxPencil2, // For Texturing & Material Creation
  RxDesktop, // For Lighting & Rendering
  RxReader, // For Animation & Motion Graphics
  RxHome, // For Architectural Visualization
  RxCube, // For Product Visualization
  RxGlobe, // For VR/AR Content Creation
  RxArrowTopRight,
} from "react-icons/rx";

import { FreeMode } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";

const serviceData = [
  {
    Icon: RxCrop,
    title: "3D Modeling",
    description:
      "Creation of high-quality, realistic 3D models for products, characters, environments, and architectural designs. This service includes precise geometry, detail optimization, and preparation for rendering or animation.",
  },
  {
    Icon: RxPencil2,
    title: "Texturing & Material Creation",
    description:
      "Applying realistic textures, materials, and shaders to 3D models to enhance visual authenticity. Includes UV mapping and PBR (Physically Based Rendering) workflows for optimal realism.",
  },
  {
    Icon: RxDesktop,
    title: "Lighting & Rendering",
    description:
      "Professional lighting setup and rendering to produce high-resolution, photorealistic visuals. This includes still images, turntable animations, and interactive renders using tools like Blender & etc",
  },
  {
    Icon: RxReader,
    title: "Animation & Motion Graphics",
    description:
      "Creating smooth animations for characters, products, or scenes. This includes motion design, camera animation, and dynamic simulations to bring designs to life.",
  },
  {
    Icon: RxHome,
    title: "Architectural Visualization",
    description:
      "Designing realistic visualizations of interior and exterior spaces. Includes floor plans, 3D walkthroughs, and photoreal renders to help clients visualize projects before construction.",
  },
  {
    Icon: RxCube,
    title: "Product Visualization",
    description:
      "Creating detailed, realistic product renders for advertising, e-commerce, and marketing purposes. Includes realistic textures, lighting, and 360° product views.",
  },
  {
    Icon: RxGlobe,
    title: "VR/AR Content Creation",
    description:
      "Developing immersive 3D assets optimized for Virtual Reality (VR) and Augmented Reality (AR) platforms. Ideal for interactive experiences, presentations, and training applications.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
      }}
      modules={[FreeMode]}
      freeMode
      grabCursor
      className="h-[240px] sm:h-[340px]"
    >
      {serviceData.map((item, i) => (
        <SwiperSlide key={i}>
          <div className="bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300">
            {/* icon */}
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>

            {/* title & description */}
            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-[350px] leading-normal">{item.description}</p>
            </div>

            {/* arrow */}
            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ServiceSlider;
