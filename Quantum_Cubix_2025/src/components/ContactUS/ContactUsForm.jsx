"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const serviceOptions = [
  { value: "web-development", label: "Web Development" },
  { value: "mobile-app", label: "Mobile App Development" },
  { value: "digital-marketing", label: "Digital Marketing" },
  { value: "seo-services", label: "SEO Services" },
  { value: "graphic-design", label: "Graphic Design" },
  { value: "consulting", label: "Business Consulting" },
  { value: "other", label: "Other" },
];

const currencyOptions = [
  { value: "USD", label: "USD - US Dollar" },
  { value: "EUR", label: "EUR - Euro" },
  { value: "GBP", label: "GBP - British Pound" },
  { value: "CAD", label: "CAD - Canadian Dollar" },
  { value: "AUD", label: "AUD - Australian Dollar" },
  { value: "JPY", label: "JPY - Japanese Yen" },
];

export default function PreRegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    currency: "",
    message: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSelectOption = (type, value) => {
    setFormData((prev) => ({ ...prev, [type]: value }));
    if (type === "service") setIsServiceOpen(false);
    if (type === "currency") setIsCurrencyOpen(false);
    if (errors[type]) {
      setErrors((prev) => ({ ...prev, [type]: "" }));
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".dropdown-container")) {
        setIsServiceOpen(false);
        setIsCurrencyOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d+$/.test(formData.phone.trim()))
      newErrors.phone = "Phone number must contain only numbers";
    else if (formData.phone.trim().length > 20)
      newErrors.phone = "Phone number must be maximum 20 digits";
    if (!formData.budget.trim()) newErrors.budget = "Budget is required";
    else if (!/^\d+$/.test(formData.budget.trim()))
      newErrors.budget = "Budget must contain only numbers";
    else if (formData.budget.trim().length > 50)
      newErrors.budget = "Budget must be maximum 50 digits";
    if (!formData.service) newErrors.service = "Please select a service";
    if (!formData.currency) newErrors.currency = "Please select a currency";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!formData.terms) newErrors.terms = "You must accept the terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [successfulSubmission, setSuccessfulSubmission] = useState(null);
  const [fieldsError, setFieldsError] = useState(null);

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const rawData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        serviceId: null, // or parseInt(formData.service) if it's an ID
        budget: formData.budget,
        currency: formData.currency,
        message: formData.message,
      };

      const response = await fetch(`${BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(rawData),
      });

      if (!response.ok) {
        const errMsg = await response.text();
        throw new Error(errMsg || "Network response was not ok");
      }

      const { message } = await response.json();

      setSuccessfulSubmission(message);

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        budget: "",
        currency: "",
        message: "",
        terms: false,
      });

      // ⏳ Reset after 3 seconds
      setTimeout(() => {
        setSuccessfulSubmission(null);
      }, 3000);
    } catch (error) {
      console.log("Submission error:", error.message);

      // Parse the error message if it's a JSON string
      try {
        const errorData = JSON.parse(error.message);
        if (errorData.message === "Validation failed" && errorData.errors) {
          // Join all error messages with line breaks
          setFieldsError(errorData.errors.join("\n"));
        } else {
          setFieldsError(errorData.message || "An error occurred");
        }
      } catch (parseError) {
        // If it's not JSON, use the error message as is
        setFieldsError(error.message || "An error occurred");
      }

      // ⏳ Reset after 3 seconds
      setTimeout(() => {
        setFieldsError(null);
      }, 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderDropdown = (type, options, isOpen, setOpen) => {
    const selectedLabel =
      options.find((opt) => opt.value === formData[type])?.label ||
      `Select ${type}`;
    return (
      <div className="relative dropdown-container">
        <motion.div
          whileTap={{ scale: 0.98 }}
          className={`w-full md:px-4 px-2 md:py-2 py-1 border-2 rounded-lg bg-[#EBEBEB] cursor-pointer ${
            errors[type] ? "border-red-500" : "border-gray-300"
          }`}
          onClick={() => setOpen(!isOpen)}
        >
          <div className="flex justify-between items-center whitespace-nowrap">
            <span
              className={formData[type] ? "text-gray-900" : "text-gray-500"}
            >
              {selectedLabel}
            </span>
            <motion.svg
              animate={{ rotate: isOpen ? 180 : 0 }}
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </motion.svg>
          </div>
        </motion.div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute z-50 mt-1 w-full bg-white max-h-60 overflow-y-auto border border-gray-200 rounded-lg shadow-md"
            >
              {options.map((opt, i) => (
                <motion.div
                  key={opt.value}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ backgroundColor: "#f3f4f6" }}
                  onClick={() => handleSelectOption(type, opt.value)}
                  className="px-4 py-2 text-gray-700 cursor-pointer hover:bg-gray-100"
                >
                  {opt.label}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {errors[type] && (
          <p className="text-red-500 text-sm mt-1 text-justify">{errors[type]}</p>
        )}
      </div>
    );
  };

  return (
    <div className=" ">
      <div className="  p-4 md:p-8 space-y-2">
        <h1 className="text-[14px] md:text-[25px] font-semibold text-gray-800">
          Provide your pre-registration information
        </h1>
        <motion.div layoutId="success-message">
          <AnimatePresence>
            {successfulSubmission && (
              <motion.h5
                key="success"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="text-green-500 text-sm mt-1"
              >
                {successfulSubmission}
              </motion.h5>
            )}
            {fieldsError && (
              <motion.h5
                key="success"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="text-red-500 text-sm mt-1"
              >
                {fieldsError}
              </motion.h5>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="John Doe"
              className={`w-full md:px-4 px-2 md:py-2 py-1 rounded-lg border-2 bg-[#EBEBEB] focus:outline-none ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm text-justify">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="user@email.com"
              className={`w-full md:px-4 px-2 md:py-2 py-1 rounded-lg border-2 bg-[#EBEBEB] focus:outline-none ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm text-justify">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+1 234 567 890"
              className={`w-full md:px-4 px-2 md:py-2 py-1 rounded-lg border-2 bg-[#EBEBEB] focus:outline-none ${
                errors.phone ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm text-justify">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Service</label>
            {renderDropdown(
              "service",
              serviceOptions,
              isServiceOpen,
              setIsServiceOpen
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Budget</label>
            <input
              type="text"
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              placeholder="e.g. 5000"
              className={`w-full md:px-4 px-2 md:py-2 py-1 rounded-lg border-2 bg-[#EBEBEB] focus:outline-none ${
                errors.budget ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.budget && (
              <p className="text-red-500 text-sm text-justify">{errors.budget}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Currency</label>
            {renderDropdown(
              "currency",
              currencyOptions,
              isCurrencyOpen,
              setIsCurrencyOpen
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows="3"
            className={`w-full md:px-4 px-2 py-1 rounded-lg border-2 bg-[#EBEBEB] focus:outline-none resize-y ${
              errors.message ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Additional details..."
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1 text-justify">{errors.message}</p>
          )}
        </div>

        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            name="terms"
            checked={formData.terms}
            onChange={handleInputChange}
            className={`w-5 h-5 mt-1 ${
              errors.terms ? "border-red-500" : "border-gray-300"
            }`}
          />
          <label className="text-sm text-gray-700">
            I confirm all the information provided is accurate and I agree to
            the applicable terms.
          </label>
        </div>
        {errors.terms && <p className="text-red-500 text-sm">{errors.terms}</p>}

        <div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`w-full md:w-auto md:px-6  px-3 py-1.5 md:py-3 text-white font-semibold bg-secondary hover:bg-secondary/80 rounded-full transition-all ${
              isSubmitting ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "SENDING..." : "SEND INQUIRY"}
          </button>
        </div>
      </div>
    </div>
  );
}
