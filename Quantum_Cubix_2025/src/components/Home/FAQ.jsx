"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { serviceFaqs } from "@/utils/demoData"; // Make sure the path is correct

export default function FAQ({ category = "Web Development" }) {
  const [openIndex, setOpenIndex] = useState(null);

  const categoryData = serviceFaqs.find(
    (item) => item.category.toLowerCase() === category.toLowerCase()
  );

  const faqs = categoryData?.faqs || [];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!faqs.length) return null;

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="heading1 font-tunnels font-bold text-center !text-secondary mb-10">
        FAQ’s
      </h2>

      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-white rounded-md shadow-md mb-4 border border-gray-100"
        >
          <button
            className="w-full text-left flex justify-between items-center px-6 py-4 font-semibold !text-secondary text-lg"
            onClick={() => toggle(index)}
          >
            <h1 className="font-tunnels heading2 !text-secondary">
              {faq.question}
            </h1>
            <span className="ml-4">
              {openIndex === index ? (
                <Minus className="!text-secondary" />
              ) : (
                <Plus className="!text-secondary" />
              )}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {openIndex === index && (
              <motion.div
                key="content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 text-gray-700 text-base md:text-lg leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </section>
  );
}
