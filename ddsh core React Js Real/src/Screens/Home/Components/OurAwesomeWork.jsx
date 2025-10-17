import React from "react";
import Container from "../../../Components/Container";
import { AnimatePresence, motion } from "framer-motion";
import TabBar from "../../../Components/TabBar";
import { tab_data } from "../../../Utils/DummyData";
import WorkLaptop from "../../../Components/WrokLaptop/WorkLaptop";
import { IMAGES } from "../../../Utils/images";

const OurAwesomeWork = () => {
    const [activeTab, setActiveTab] = React.useState(0);
    const [selectedTabs, setSelectedTabs] = React.useState("ui/ux design");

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
        ],
        "app development": [
            IMAGES.APPONE,
            IMAGES.APPTWO,
            IMAGES.APPTHREE,
            IMAGES.APPFOUR,
            IMAGES.APPFIVE,
            IMAGES.APPSIX,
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

    const filteredImages = React.useMemo(() => {
        return tabImageData[selectedTabs] || [];
    }, [selectedTabs]);

    return (
        <Container>
            <div className="flex items-center flex-col md:gap-2 gap-1 justify-center">
                <p className="subheading font-semibold text-white_color">
                    Our Awesome Work
                </p>
            </div>

            <TabBar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                tabData={tab_data}
                maindiv="mx-auto md:py-6 py-4"
                innerdiv="md:px-6 px-2 py-1"
                setSelectedTabs={setSelectedTabs}
            />

            <WorkLaptop images={filteredImages} selectedTabs={selectedTabs} />
        </Container>
    );
};

export default OurAwesomeWork;
