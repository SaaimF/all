import React, { useState } from "react";
import { OurProcessData } from "../../../Utils/DummyData";

const OverlayImage = ({ image, title, description }) => {
  const [showOverlay, setShowOverlay] = useState(false);

  const handleEnter = () => setShowOverlay(true);
  const handleLeave = () => setShowOverlay(false);
  const handleToggle = () => setShowOverlay((prev) => !prev);

  return (
    <div
      className="relative w-full group overflow-hidden rounded-lg"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={handleToggle}
    >
      <img
        width={300}
        height={400}
        src={image}
        alt={title}
        className="sm:w-full sm:h-full min-h-[20vh] min-w-[16vh] object-cover transition-transform duration-500 cursor-pointer"
        style={{ transform: showOverlay ? "scale(1.05)" : "scale(1)" }}
      />

      <div
        className={`absolute bottom-0 left-0 w-full h-full bg-black/50 text-white p-4 
          transition-transform duration-500 ease-in-out flex flex-col items-start space-y-2
          ${showOverlay ? "translate-y-0" : "translate-y-full"}`}
      >
        <h5 className="text2 font-semibold">{title}</h5>
        <p className="text4 font-medium">{description}</p>
      </div>
    </div>
  );
};

const OurProcess = () => {
  return (
    <div className="container mx-auto md:py-8 py-4 p-4">
      <div className="flex flex-col md:flex-row md:gap-12 gap-4">
        {/* Left: Image Grid */}
        <div className="w-full md:w-2/3 flex gap-4">
          {[0, 2].map((i) => (
            <div
              key={i}
              className="flex flex-col  md:h-[90%] sm:h-[60vh] gap-4"
            >
              <OverlayImage {...OurProcessData[i]} />
              <OverlayImage {...OurProcessData[i + 1]} />
            </div>
          ))}
          <div className="h-[1px] mt-96" />
        </div>

        {/* Right: Text Section */}
        <div className="w-full md:w-1/3 text-white_color sticky top-5 self-start h-fit">
          <div className="transition-all duration-300 z-10 space-y-4">
            <h3 className="subheading font-medium">
              How We Bring Ideas to Life{" "}
            </h3>
            <p className="text3 md:w-[90%]">
              At Dev Design Studiohub, we don’t just follow a process — we craft
              a journey with you. From the initial spark of an idea to a fully
              launched digital product, every step is designed to align with
              your goals, engage your audience, and elevate your brand. We blend
              strategic planning, creative design, and expert code development
              to ensure every project delivers purposefully and precisely. Our
              focus is on turning your vision into a tangible digital success.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurProcess;
