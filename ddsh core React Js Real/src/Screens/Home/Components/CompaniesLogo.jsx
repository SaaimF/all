import { useEffect, useRef } from "react";
import { IMAGES } from "../../../Utils/images"; // Adjust path as needed

const CompaniesLogo = () => {
  const carouselContainerRef = useRef(null);

  useEffect(() => {
    const scrollerContent = Array.from(carouselContainerRef.current.children);
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      carouselContainerRef.current.appendChild(duplicatedItem);
    });
  }, []);

  const logoImages = Array.from({ length: 26 }, (_, i) => {
    const key = `LOGO_ (${i + 1})`;
    const img = IMAGES[key];
    if (!img) console.warn("Missing:", key);
    return { img };
  });

  return (
    <div className="w-full py-4 -mt-2">
      <div className="text-center flex flex-col items-center justify-between">
        <div className="w-full flex items-center whitespace-nowrap overflow-hidden gap-24">
          <div className="bg-secondary1 rounded-md overflow-hidden">
            <div className="[mask:linear-gradient(to_right,transparent,white_25%,white_75%,transparent)]">
              <div
                ref={carouselContainerRef}
                className="flex justify-between animate-carousel w-max"
                style={{ animationDuration: "80s" }}
              >
                {logoImages.map((img, index) => (
                  <div key={index} className="-rotate-45 flex flex-col gap-5">
                    <div className="mt-4">
                      <img
                        width={200}
                        height={120}
                        src={img.img}
                        className="lg:w-[200px] md:w-[120px] sm:w-[80px] w-[60px] object-contain rotate-45 text-white"
                        alt={`Company Logo ${index + 1}`}
                        draggable={false}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompaniesLogo;
