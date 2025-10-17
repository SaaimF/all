import React, { useRef, useEffect, useState } from "react";
import StepCard from "../Components/ServiceDet/StepCard";

const TimelineSection = ({ steps }) => {
  const containerRef = useRef(null);
  const stepRefs = useRef([]);
  const [activeStep, setActiveStep] = useState(0);
  const [lines, setLines] = useState([]);

  // Center alignment active step detection
  useEffect(() => {
    const handleScroll = () => {
      const centerY = window.innerHeight / 2;
      let closestIndex = 0;
      let closestDistance = Infinity;

      stepRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const middle = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - middle);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveStep(closestIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Run on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Build line segments between steps
  useEffect(() => {
    if (!containerRef.current || stepRefs.current.length < 2) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const newLines = [];

    for (let i = 0; i < stepRefs.current.length - 1; i++) {
      const from = stepRefs.current[i]?.getBoundingClientRect();
      const to = stepRefs.current[i + 1]?.getBoundingClientRect();

      if (from && to) {
        const top = from.top + from.height / 2 - containerRect.top;
        const bottom = to.top + to.height / 2 - containerRect.top;

        newLines.push({
          top,
          height: bottom - top,
        });
      }
    }

    setLines(newLines);
  }, [steps]);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-screen-lg py-16">
      {/* Timeline Line Segments */}
      {lines.map((line, idx) => (
        <div
          key={idx}
          className="absolute left-1/2 transform -translate-x-1/2 w-[2px] transition-colors duration-500 hidden md:block"
          style={{
            top: `${line.top}px`,
            height: `${line.height}px`,
            backgroundColor: idx < activeStep ? "#00ACFF" : "#9CA3AF",
          }}
        />
      ))}

      {/* Steps with Dots */}
      <div className="space-y-20 z-10 relative">
        {steps.map((step, index) => (
          <div
            key={index}
            ref={(el) => (stepRefs.current[index] = el)}
            className="relative"
          >
            {/* Dot */}
            <div
              className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full top-1/2 z-10 transition-all duration-300 hidden md:block ${
                activeStep === index
                  ? "bg-white border-4 border-blue_color shadow-[0_0_12px_4px_rgba(0,172,255,0.6)] scale-110"
                  : "bg-white border-4 border-gray_color"
              }`}
            />

            {/* StepCard */}
            <StepCard
              {...step}
              isReversed={index % 2 !== 0}
              isActive={activeStep === index}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelineSection;
