import React from "react";
import { GoDotFill } from "react-icons/go";
import { ApplyPopupDeatils } from "../../Utils/DummyData";

const LefSection = () => {
  return (
    <div className="w-full mb-10 order-2 md:order-1">
      <div className="md:mx-0 md:w-full w-[80%] mx-auto">
        <p className="font-Barlow font-bold text1 text-white">
          Open Application
        </p>

        {ApplyPopupDeatils &&
          ApplyPopupDeatils.map((val, ind) => (
            <div className="mt-6" key={ind}>
              {val.contentHeading && (
                <p className="font-Barlow font-semibold text9">
                  {val.contentHeading}
                </p>
              )}
              {val.content && (
                <p className="font-NunitoSans text11 mt-2 mb-6 text-white/70">
                  {val.content}
                </p>
              )}

              {val.title && (
                <p className="font-Barlow font-semibold text9">{val.title}</p>
              )}
              {val.points &&
                val.points.map((item, subInd) => (
                  <div className="list-disc px-5" key={subInd}>
                    <div className="flex mt-3 gap-2">
                      <span className="text-white text2 mt-1">
                        <GoDotFill />
                      </span>
                      <span className="font-NunitoSans text12 text-white/70">
                        {item}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          ))}
      </div>
    </div>
  );
};

export default LefSection;
