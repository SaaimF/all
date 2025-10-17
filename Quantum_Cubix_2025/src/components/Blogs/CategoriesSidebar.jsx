"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const CategoriesSidebar = ({ categories }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get("category");

  const handleCategoryClick = (categoryName) => {
    const params = new URLSearchParams(searchParams.toString());
    if (categoryName === selectedCategory) {
      params.delete("category"); // Toggle off
    } else {
      params.set("category", categoryName);
    }

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const handleClearFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");
    params.delete("search");
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="my-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[40px] font-bold text-secondary font-tunnels">
          Categories
        </h3>
        {selectedCategory && (
          <button
            onClick={handleClearFilter}
            className="text-sm text-red-600 hover:underline"
          >
            Clear Filter ✕
          </button>
        )}
      </div>

      <ul className="space-y-2">
        {categories.map((category) => (
          <li
            key={category.id}
            onClick={() => handleCategoryClick(category.name)}
            className={`cursor-pointer text-xl transition-all duration-300 hover:text-primary/60 ${
              selectedCategory === category.name
                ? "text-primary font-bold"
                : "text-gray-700"
            }`}
          >
            {category.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesSidebar;
