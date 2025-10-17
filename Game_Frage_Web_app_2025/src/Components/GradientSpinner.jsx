import React from "react";

const GradientSpinner = () => {
  return (
    <div className="flex justify-center items-center h-screen py-10">
      <div className="p-4 bg-gradient-to-tr from-yellow via-moonGlow to-goldenrod animate-spin rounded-full">
        <div className="bg-main rounded-full">
          <div className="w-24 h-24 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default GradientSpinner;
