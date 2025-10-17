import React, { useState, useRef, useEffect } from "react";
import { IMAGES } from "../Utils/images";
const SearchInput = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const searchInputRef = useRef(null);

    const toggleSearch = () => {
        setIsExpanded(!isExpanded);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        // Add search logic here
        console.log("Searching for:", searchValue);

        setIsExpanded(false);
    };

    const handleClose = () => {
        setIsExpanded(false);
        setSearchValue("");
    };

    // Focus input when expanded
    useEffect(() => {
        if (isExpanded && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isExpanded]);

    // Close search on escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === "Escape" && isExpanded) {
                handleClose();
            }
        };

        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, [isExpanded]);

    return (
        <div className="relative" >
            {!isExpanded ? (
                // Search Icon Button
                <button
                    onClick={toggleSearch}
                    className="cursor-pointer w-fit p-2  hover:bg-opacity-10 rounded-md transition-all duration-200"
                >
                    <img
                        src={IMAGES.SEARCH}
                        alt="search"
                        className="md:w-[28px] w-[12px] object-contain"
                    />
                </button>
            ) : (
                // Expanded Search Bar
                <div className="flex items-center gap-2 bg-whiteColor bg-opacity-10 rounded-md md:px-3 px-2 md:py-2 py-0.5 border border-whiteColor border-opacity-20">
                    <img
                        src={IMAGES.SEARCHDARK}
                        alt="search"
                        className="md:w-[20px] w-[10px] object-contain opacity-70 cursor-pointer "
                    />
                    <form onSubmit={handleSearch} className="flex-1">
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            placeholder="Search..."
                            className="bg-transparent text-balticSea placeholder:text-balticSea placeholder-opacity-70 outline-none w-full md:text-sm text-xs"
                        />
                    </form>
                    <button
                        onClick={handleClose}
                        className="cursor-pointer hover:bg-whiteColor hover:bg-opacity-20 rounded-full p-1 transition-all duration-200"
                    >
                        <svg
                            className="md:w-[16px] w-[12px] h-auto"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>
            )}
        </div>
    );
};

export default SearchInput; 