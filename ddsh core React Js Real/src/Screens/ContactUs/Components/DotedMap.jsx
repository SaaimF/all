import React from "react";
import { IMAGES } from "../../../Utils/images";

const DotedMap = () => {
  return (
    <div className="md:py-10 py-5">
      <img
        width={800}
        height={500}
        className="w-full object-contain"
        src={IMAGES.MAP}
        alt={IMAGES.MAP}
      />
    </div>
  );
};

export default DotedMap;
