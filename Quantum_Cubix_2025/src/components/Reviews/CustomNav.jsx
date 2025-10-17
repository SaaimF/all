import { ArrowLeft, ArrowRight,  } from "lucide-react"; // or your preferred icon library
import { useSwiper } from "swiper/react";

const CustomNav = () => {
  const swiper = useSwiper();

  return (
    <div className="flex justify-between absolute top-1/2 left-0 w-full px-4 z-20 -translate-y-1/2">
      <button
        onClick={() => swiper.slidePrev()}
        className="bg-white/40 text-black p-2 rounded-full shadow hover:bg-gray-200 transition"
      >
        <ArrowLeft className="w-5 h-5 text-4xl text-secondary" />
      </button>

      <button
        onClick={() => swiper.slideNext()}
        className="bg-white/40 text-black p-2 rounded-full shadow hover:bg-gray-200 transition"
      >
        <ArrowRight className="w-5 h-5 text-4xl text-secondary" />
      </button>
    </div>
  );
};
export default CustomNav;