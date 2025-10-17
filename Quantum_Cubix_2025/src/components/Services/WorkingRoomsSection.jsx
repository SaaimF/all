"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/**
 * @param {{
 *  heading: string;
 *  subheading: string;
 *  items: {
 *    id: number;
 *    label: string;
 *    title: string;
 *    description: string;
 *    image: string;
 *  }[];
 * }} props
 */
export default function WhatSetsUsApartSection({ heading, subheading, items }) {
  const [activeTab, setActiveTab] = useState(items[0]);

  return (
    <section className="relative bg-[#111] py-24 px-6 text-white bg-[url('/images/cubic-bg.png')] bg-cover bg-no-repeat">
      

      <div className="text-center mb-12 relative z-10">
        <h2 className="text-5xl md:text-7xl font-extrabold text-secondary font-tunnels">
          {heading}
        </h2>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-center">{subheading}</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr_300px] items-stretch relative z-10">
        {/* Tab List */}
        <div className="bg-[#E81E5A] py-6 px-4 space-y-4 scale-95 origin-top-right z-20 translate-x-5">
          {items.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item)}
              className={`cursor-pointer font-bold text-base p-3 ${
                activeTab.id === item.id ? "bg-white text-black" : "text-white"
              } transition duration-500 rounded`}
            >
              {`0${index + 1}. ${item.label}`}
            </div>
          ))}
        </div>

        {/* Image Section */}
        <div className="relative w-full h-full min-h-[300px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.image}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={
                  activeTab?.image?.startsWith("/images")
                    ? activeTab.image
                    : `/images${activeTab.image}`
                }
                alt={activeTab.label}
                fill
                className="object-cover "
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Text Section */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-white text-black p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-3xl font-bold">{activeTab.title}</h3>
              <p className="mt-4 text-gray-600 text-justify">{activeTab.description}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
