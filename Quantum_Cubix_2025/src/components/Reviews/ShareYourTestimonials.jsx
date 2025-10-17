"use client";

import { useState } from "react";
import { UploadCloud, Send, CheckCircle } from "lucide-react";
import { InputField, TextAreaField } from "../Home/ContactSection";
import { SubjectDropdown } from "../Home/SubjectDropDown";
import Image from "next/image";

export default function TestimonialForm() {
  const [rating, setRating] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);

  return (
    <div className="bg-[#EEEEF2] items-center justify-center">
      <h2 className="heading1 !text-secondary text-center md:text-left pt-10">
        Share Your Testimonial
      </h2>

      <div className="w-full container mx-auto bg-[#EEEEF2] p-6 md:p-10 flex flex-col md:flex-row gap-6  items-center justify-center">
        {/* Left Image */}
        <div className="flex-shrink-0 w-full md:w-1/2 flex items-center justify-center">
          <div className="rounded-lg overflow-hidden">
            <img
              src="/images/Testimonial-person.png"
              alt="Businessman"
              className="object-cover w-full h-auto hidden md:block"
            />
          </div>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <InputField label="Full Name" />
            <InputField label="Phone Number" />
          </div>

          <InputField label="Email" />
          <SubjectDropdown />

          <div className="flex gap-4">
            <TextAreaField label="Message" className="resize-none" />

            {/* Upload Box */}
            <div className="relative px-10 py-4 border border-gray-300 rounded flex items-center justify-center cursor-pointer flex-col  ">
              {uploadedFile ? (
                <div className="flex flex-col items-center">
                  <Image
                    src={URL.createObjectURL(uploadedFile)}
                    alt="Preview"
                    width={100}
                    height={100}
                    className="rounded mb-2 object-cover"
                  />
                  <button
                    onClick={() => setUploadedFile(null)}
                    className="text-xs text-red-500 underline hover:text-red-700"
                  >
                    Remove File
                  </button>
                </div>
              ) : (
                <>
                  <UploadCloud className="w-6 h-6 text-secondary" />
                  <p className="paragraph text-center">Upload</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) setUploadedFile(file);
                    }}
                    className="absolute w-full h-full opacity-0 top-0 left-0 cursor-pointer"
                  />
                </>
              )}
            </div>
          </div>

          {/* Star Rating */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-sm text-[#d92e4d] font-medium">
                Rate Your Experience :
              </span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-xl ${
                    star <= rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button className="w-full bg-[#d92e4d] hover:bg-[#c1223f] text-white py-2 rounded flex items-center justify-center gap-2 transition-all">
            Send <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
