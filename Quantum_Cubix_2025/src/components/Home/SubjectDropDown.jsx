import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";

export const SubjectDropdown = () => {
  const serviceOptions = [
    { value: "web-development", label: "Web Development" },
    { value: "mobile-app", label: "Mobile App Development" },
    { value: "digital-marketing", label: "Digital Marketing" },
    { value: "seo-services", label: "SEO Services" },
    { value: "graphic-design", label: "Graphic Design" },
    { value: "consulting", label: "Business Consulting" },
    { value: "other", label: "Other" },
  ];

  const [selectedOption, setSelectedOption] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const selectOption = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative text-left">
      <button
        type="button"
        onClick={toggleDropdown}
        className="w-full bg-transparent border-2 border-gray-300 rounded-lg px-4 py-3 text-sm flex items-center justify-between text-gray-500 focus:outline-none focus:border-secondary"
      >
        <span>
          {selectedOption ? selectedOption.label : "Select a subject"}
        </span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute z-50 w-full mt-1 bg-[#EEEEF2] border border-gray-300 rounded-lg shadow-md overflow-hidden"
          >
            {serviceOptions.map((option) => (
              <li
                key={option.value}
                onClick={() => selectOption(option)}
                className={`cursor-pointer px-4 py-2 text-sm hover:bg-secondary hover:text-white text-primary transition-all flex items-center justify-between ${
                  selectedOption?.value === option.value
                    ? "bg-secondary/10"
                    : ""
                }`}
              >
                {option.label}
                {selectedOption?.value === option.value && (
                  <Check className="h-4 w-4 text-secondary" />
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Hidden input for form submission */}
      <input
        type="hidden"
        name="subject"
        value={selectedOption ? selectedOption.value : ""}
      />
    </div>
  );
};
