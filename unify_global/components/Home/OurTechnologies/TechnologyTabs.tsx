"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { over_technology } from "@/utils/dummyData";


export default function TechnologyTabs() {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className="flex flex-col md:flex-row md:border-t">
            {/* Left Tabs */}
            <div className="md:w-1/4 w-full md:border-r bg-white flex md:flex-col flex-row overflow-x-auto md:overflow-visible">
                {over_technology.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveTab(index)}
                        className={`relative px-6 py-3 mt-8 text-lg text-start  transition-all duration-300 
              ${activeTab === index ? "text-secondary bg-gradient-to-r from-primary/30 rounded-full via-45% to-white w-fit font-bold font-merriweather cursor-default" : "text-gray-500 font-light cursor-pointer"} 
              hover:text-secondary flex-shrink-0 heading2 `}
                    >
                        {activeTab === index && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute inset-0 bg-green-100 rounded-full -z-10"
                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            />
                        )}

                        {item.tabName}
                    </button>
                ))}
            </div>

            {/* Right Content */}
            <div className="flex-1 p-8 overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-10"
                    >
                        {over_technology[activeTab].categories.map((category, idx) => (
                            <div key={idx}>
                                <h3 className="text-xl font-semibold mb-4 capitalize">{category.title}</h3>
                                <div className="flex flex-wrap gap-6">
                                    {category.tools.map((tool, i) => {
                                        const Icon = tool.icon;
                                        return (
                                            <div
                                                key={i}
                                                className="flex items-center justify-start gap-3 px-4 py-3 bg-gray-100 rounded-full hover:bg-secondary hover:transition-colors hover:duration-300 hover:ease-linear transition group cursor-pointer"
                                            >
                                                <Icon className="md:text-3xl text-xl text-secondary group-hover:text-white" />
                                                <div className="relative  overflow-hidden group">
                                                    {/* Top (default visible text) */}
                                                    <p className="text-sm text-secondary heading4 font-semibold transition-all duration-500 ease-in-out transform group-hover:-translate-y-full">
                                                        {tool.name}
                                                    </p>

                                                    {/* Bottom (hidden initially, moves up on hover) */}
                                                    <p className="text-sm text-secondary group-hover:text-white heading4 font-semibold absolute top-full left-0 w-full transition-all duration-500 ease-in-out transform group-hover:-translate-y-full">
                                                        {tool.name}
                                                    </p>
                                                </div>

                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
