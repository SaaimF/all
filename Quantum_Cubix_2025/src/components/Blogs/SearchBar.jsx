"use client";

import React, { useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { useRouter, useSearchParams } from "next/navigation";

const SearchBar = ({ search, setSearch }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Keep search input in sync with URL
  useEffect(() => {
    const searchParam = searchParams.get("search") || "";
    setSearch(searchParam);
  }, [searchParams, setSearch]);

  const handleSearchChange = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);

    const params = new URLSearchParams(searchParams.toString());

    if (newSearch.trim()) {
      params.set("search", newSearch);
    } else {
      params.delete("search");
    }

    router.replace(`?${params.toString()}`, { scroll: false });

    const section = document.getElementById("blog-list-section");
    if (section) {
      setTimeout(() => {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 10);
    }
  };

  return (
    <div className="flex overflow-hidden rounded-lg border border-black w-full max-w-md">
      <input
        type="text"
        name="search"
        placeholder="Search"
        value={search}
        onChange={handleSearchChange}
        className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 focus:outline-none"
      />
      <button
        type="button"
        disabled
        className="bg-[#D82045] px-4 text-white flex items-center justify-center opacity-50 cursor-default"
      >
        <FiSearch size={18} />
      </button>
    </div>
  );
};

export default SearchBar;
