"use client";

import Image from "next/image";
import React, { useState } from "react";
import BlogList from "./BlogList";
import CategoriesSidebar from "./CategoriesSidebar";
import SearchBar from "./SearchBar";
import { motion, AnimatePresence } from "framer-motion";
import { getPagination } from "@/lib/constant";
import NewslatterCard from "./NewslatterCard";

const TrendingTopics = ({ blogs, categories }) => {
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 8;


  // Pagination logic
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(blogs.length / blogsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    const target = document.getElementById("blog-list-section"); // or a ref
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="relative py-[100px] bg-white text-primary"
      id="blog-list-section"
    >
      <Image
        src={"/images/trending-topics-bg.png"}
        alt="trending-topics-bg"
        fill
        className="object-cover -z-10 opacity-10"
      />
      <h1 className="heading1 !text-secondary mb-8">Our Blogs</h1>
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-10">
        {/* Blog Section */}
        <div className="relative md:col-span-2">
          <div className="sticky top-10 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <BlogList blogs={currentBlogs} />
              </motion.div>
            </AnimatePresence>

            {/* Pagination */}
            <div className="flex flex-wrap items-center gap-2 mt-10 mx-auto justify-center">
              {/* Prev Button */}
              <button
                onClick={() =>
                  currentPage > 1 && handlePageChange(currentPage - 1)
                }
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300 ${
                  currentPage === 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-white text-primary border-primary hover:bg-primary hover:text-white"
                }`}
              >
                ← Prev
              </button>

              {/* Page Buttons */}
              {getPagination(currentPage, totalPages).map((page, index) => (
                <React.Fragment key={index}>
                  {page === "..." ? (
                    <span className="px-3 py-2 text-gray-400">...</span>
                  ) : (
                    <button
                      onClick={() => handlePageChange(page)}
                      className={`px-4 py-2 min-w-[40px] rounded-full border shadow-sm text-sm font-semibold transition-all duration-300 transform ${
                        currentPage === page
                          ? "bg-primary text-white scale-105"
                          : "bg-white text-primary border-primary hover:bg-primary hover:text-white hover:scale-105"
                      }`}
                    >
                      {page}
                    </button>
                  )}
                </React.Fragment>
              ))}

              {/* Next Button */}
              <button
                onClick={() =>
                  currentPage < totalPages && handlePageChange(currentPage + 1)
                }
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300 ${
                  currentPage === totalPages
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-white text-primary border-primary hover:bg-primary hover:text-white"
                }`}
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Section */}
        <div className="relative">
          <div className="sticky top-10 space-y-6">
            <SearchBar search={searchText} setSearch={setSearchText} />
            <CategoriesSidebar categories={categories} />
            <NewslatterCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingTopics;
