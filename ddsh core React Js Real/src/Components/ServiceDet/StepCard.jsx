import React from 'react';
import Button from '../Button'; // Make sure this path is correct in your React project

const StepCard = ({ stepNumber, title, description, image, isReversed }) => {
  return (
    <div
      className={`flex flex-col ${
        isReversed ? 'md:flex-row-reverse' : 'md:flex-row'
      } items-center justify-between w-full md:gap-20 p-4 relative`}
    >
      {/* Text Section */}
      <div className="flex flex-col justify-center md:p-4 p-2 rounded-lg w-full md:w-1/2">
        <div>
          <Button
            btnname={`Stage ${stepNumber}`}
            btnStyle="text2 font-semibold text-blue_color border border-white_color md:px-4 px-2 py-2 md:py-3 rounded-full mx-auto mb-6"
            disabled={true}
          />
          <h2 className="text-3xl font-bold text-white">{title}</h2>
        </div>
        <p className="text-white md:mb-4 mb-2 mt-2">{description}</p>
      </div>

      {/* Image Section */}
      <div className="flex flex-col items-center justify-center p-4 rounded-lg w-full md:w-1/2">
        <img
          src={image}
          alt={title}
          className="md:w-[630px] w-[315px] h-auto rounded-2xl"
        />
      </div>
    </div>
  );
};

export default StepCard;
