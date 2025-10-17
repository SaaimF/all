import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

// TabBar Component
const TabBar = ({
    activeTab,
    setActiveTab,
    tabData,
    maindiv = "",
    innerdiv = "",
}) => {
    return (
        <div className={`md:w-[75%] w-full ${maindiv} text-white_color`}>
            <div className="relative flex items-center justify-between py-2 px-2 bg-[#323232] rounded-full overflow-hidden">
                {tabData.map((item, index) => {
                    const isActive = index === activeTab;
                    return (
                        <div
                            key={index}
                            onClick={() => setActiveTab(index)}
                            className={`relative cursor-pointer ${innerdiv} w-full text-center z-10`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="tab-indicator"
                                    className="absolute inset-0 bg-gradient-to-r from-cyan_color to-blue_color rounded-full z-0"
                                    transition={{
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 30,
                                    }}
                                />
                            )}

                            <motion.h3
                                className={`relative z-10 text3 py-2 ${isActive ? "text-white" : "text-gray-400"
                                    }`}
                                transition={{ duration: 0.3 }}
                            >
                                {item}
                            </motion.h3>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// CareerHeader Component
const CareerHeader = ({ selectedTabs, setSelectedTabs }) => {
    const [departments, setDepartments] = useState([]);
    const [activeTab, setActiveTab] = useState(0);

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const res = await axios.get(
                    "https://api.devdesignstudiohub.com/departments"
                );
                setDepartments(res.data.departments);
                if (!res) {
                    console.log(res.data.departments);

                }
                setSelectedTabs(res.data.departments[0]?.id || null);
            } catch (err) {
                console.error("Failed to fetch departments", err);
            }
        };

        fetchDepartments();
    }, [setSelectedTabs]);

    const handleTabChange = (index) => {
        setActiveTab(index);
        const selectedDept = departments[index];
        if (selectedDept) {
            setSelectedTabs(selectedDept.id);
        }
    };

    return (
        <div>
            {/* Header Text */}
            <div className="flex flex-col gap-2 text-white_color">
                <span className="subheading font-bold">Be a part of our mission</span>
                <span className="text3 md:w-[30%] w-full">
                    We’re looking for passionate people to join us on our mission. We
                    value flat hierarchies, clear communication, full ownership and
                    responsibility.
                </span>
            </div>

            {/* Tabs */}
            <div className="md:py-10 py-4">
                <TabBar
                    activeTab={activeTab}
                    setActiveTab={handleTabChange}
                    tabData={departments.map((dept) => dept.name)}
                    innerdiv="md:px-6 px-2 py-[3px]"
                    setSelectedTabs={setSelectedTabs}
                />
            </div>

            <div className="md:mb-4 mb-2">
                <hr className="w-full bg-gray_color h-[2px]" />
            </div>
        </div>
    );
};

export default CareerHeader;
