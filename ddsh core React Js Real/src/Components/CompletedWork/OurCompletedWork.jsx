import React, { useState } from "react";
import { gridData } from "../../Utils/DummyData"; // Adjust path as needed

const OurCompletedWork = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:p-6 p-3">
      {gridData.map((item, index) => {
        const isHovered = hoveredIndex === index;

        return (
          <div
            key={index}
            className={`relative group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 ${
              item.type === "image"
                ? "flex items-center justify-center aspect-[4/3] bg-muted"
                : "flex flex-col justify-center text-white px-6"
            }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {item.type === "image" ? (
              <>
                {/* Default Image */}
                <img
                  src={item.content}
                  alt={`Grid item ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-in-out ${
                    isHovered ? "opacity-0" : "opacity-100"
                  }`}
                  loading="lazy"
                />

                {/* Hover Image */}
                {item.hoverImage && (
                  <img
                    src={item.hoverImage}
                    alt={`Grid item hover ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-in-out ${
                      isHovered ? "opacity-100" : "opacity-0"
                    }`}
                    loading="lazy"
                  />
                )}
              </>
            ) : item.type === "text" ? (
              <>
                <h3 className="text-xl font-semibold">{item.content.title}</h3>
                <p className="text-base text-gray-400">
                  {item.content.description}
                </p>
              </>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

export default OurCompletedWork;
