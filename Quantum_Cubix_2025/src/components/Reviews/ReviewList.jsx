"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import CurrentReviewsSlider from "./CurrentReviews";
import { getPagination } from "@/lib/constant";
import { reviews } from "@/utils/reviews";

const reviewsCategory = ["Development", "Animation", "Designing", "Marketing"];
const reviewsPerPage = 12;

// Animation Variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// Safe groupBy function with fallback
const safeGroupBy = (array, keyFn) => {
  if (typeof Object.groupBy === "function") {
    return Object.groupBy(array, keyFn);
  }

  return array.reduce((acc, item) => {
    const key = keyFn(item);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
};

const ReviewList = () => {
  const [activeTab, setActiveTab] = useState("Development");

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => review.category === activeTab);
  }, [activeTab]);

  const reviewsResult = useMemo(() => {
    return safeGroupBy(filteredReviews, ({ subCategory }) => subCategory);
  }, [filteredReviews]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
      <div className="py-20 md:px-4 px-2 container text-primary mx-auto">
        <h1 className="heading1 !text-secondary text-center">Client Reviews</h1>
        <p className="text-base md:text-lg text-center w-full md:w-2/3 mx-auto">
          We value our clients' trust. Here’s what they’re saying about partnering
          with Quantum Cubix to build exceptional digital products.
        </p>

        {/* Tabs */}
        <div className="mt-8 relative flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 bg-card shadow-xl px-3 sm:px-6 md:px-8 py-2 rounded-full w-max mx-auto">
          {reviewsCategory.map((tab) => (
              <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className="relative text-sm sm:text-base md:text-md lg:text-lg font-medium px-3 sm:px-4 md:px-6 py-2 md:py-0 rounded-full transition-all duration-300 text-white cursor-pointer"
              >
                {activeTab === tab && (
                    <motion.div
                        layoutId="activeTab"
                        className="absolute bg-secondary rounded-full h-full md:h-16 w-full inset-0 top-1/2 -translate-y-1/2"
                        transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                    />
                )}
                <span
                    className={`relative z-10 ${
                        activeTab === tab ? "text-white" : ""
                    }`}
                >
              {tab}
            </span>
              </button>
          ))}
        </div>

        {/* Review Cards with Animation */}
        {Object.entries(reviewsResult).map(([subCategory, reviewList], idx) => (
            <div key={idx}>
              <h1 className="heading1 !text-secondary pt-10">{subCategory}</h1>
              <motion.div
                  key={activeTab}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
              >
                <CurrentReviewsSlider
                    reviews={reviewList}
                    cardVariants={cardVariants}
                />
              </motion.div>
            </div>
        ))}
      </div>
  );
};

export default ReviewList;
