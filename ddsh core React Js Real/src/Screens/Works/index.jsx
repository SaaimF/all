import React, { useState, useMemo } from "react";
import { tab_data } from "../../Utils/DummyData";
import Container from "../../Components/Container";
import OurWork from "./Components/OurWork";
import TabBar from "../../Components/TabBar";
import WorkLaptop from "../../Components/WrokLaptop/WorkLaptop";
import OurCompletedWorks from "./Components/OurCompletedWorks";
import OurCompletedWork from "../../Components/CompletedWork/OurCompletedWork";
import Review from "../../Components/Review/Review";
import { IMAGES } from "../../Utils/images";

const Work = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedTabs, setSelectedTabs] = useState("ui/ux design");

  const tabImageData = {
    "website development": [
      IMAGES.WEB,
      IMAGES.WEBTWO,
      IMAGES.WEBTHREE,
      IMAGES.WEBFOUR,
      IMAGES.WEBFIVE,
      IMAGES.WEBSIX,
      IMAGES.WEBSEVEN,
      IMAGES.WEBEIGHT,
    ],
    "graphic design": [
      IMAGES.GRAPHICONE,
      IMAGES.GRAPHICTWO,
      IMAGES.GRAPHICTWELVE,
      IMAGES.GRAPHICTHREE,
      IMAGES.GRAPHICTHIRTEEN,
      IMAGES.GRAPHICTEN,
      IMAGES.GRAPHICSIX,
      IMAGES.GRAPHICSEVEN,
      IMAGES.GRAPHICFOUR,
      IMAGES.GRAPHICFOURTEEN,
      IMAGES.GRAPHICNINE,
      IMAGES.GRAPHICFIVE,
      IMAGES.GRAPHICELEVEN,
      IMAGES.GRAPHICEIGHT,
      IMAGES.GRAPHICEIGHT,
      IMAGES.GRAPHICN1,
      IMAGES.GRAPHICN2,
      IMAGES.GRAPHICN3,
    ],
    "app development": [
      IMAGES.APPONE,
      IMAGES.APPTWO,
      IMAGES.APPTHREE,
      IMAGES.APPFOUR,
      IMAGES.APPFIVE,
      IMAGES.APPSIX,
      IMAGES.APPSEVEN,
      IMAGES.APPEIGHT,
      IMAGES.APPNINE,
    ],
    "ui/ux design": [
      IMAGES.WEB,
      IMAGES.WEBTWO,
      IMAGES.WEBTHREE,
      IMAGES.WEBFOUR,
      IMAGES.WEBFIVE,
      IMAGES.WEBSIX,
      IMAGES.WEBSEVEN,
      IMAGES.WEBEIGHT,
    ].reverse(),
  };

  const filteredImages = useMemo(() => {
    return tabImageData[selectedTabs] || [];
  }, [selectedTabs]);

  return (
    <>
      <div className="container mx-auto md:p-6 p-3">
        <OurWork />

        <TabBar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabData={tab_data}
          maindiv="mx-auto md:py-10 py-4"
          innerdiv="md:px-6 px-2 py-2"
          setSelectedTabs={setSelectedTabs}
        />

        <WorkLaptop images={filteredImages} selectedTabs={selectedTabs} />

        <OurCompletedWorks />
        <OurCompletedWork />
      </div>

      {/* <Review /> */}
    </>
  );
};

export default Work;
