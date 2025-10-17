import React from "react";
import { motion } from "framer-motion";

const TabBar = ({
  activeTab,
  setActiveTab,
  tabData,
  maindiv = "",
  innerdiv = "",
  setSelectedTabs,
}) => {
  return (
    <div className={`md:w-[75%] w-full ${maindiv} text-white_color`}>
      <div className="relative flex items-center justify-between py-2 px-2 bg-[#323232] rounded-full overflow-hidden">
        {tabData.map((item, index) => {
          const isActive = index === activeTab;
          return (
            <div
              key={index}
              onClick={() => {
                setActiveTab(index);
                setSelectedTabs(item.toLowerCase());
              }}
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
                className={`relative z-10 text3 py-2 ${
                  isActive ? "text-white" : "text-gray-400"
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

export default TabBar;
