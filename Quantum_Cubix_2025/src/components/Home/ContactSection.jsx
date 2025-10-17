"use client";

import Image from "next/image";
import { submitContactForm } from "@/actions/contact";
import { useFormStatus } from "react-dom";
import { SubjectDropdown } from "./SubjectDropDown";
import { useEffect, useState } from "react";

export const InputField = ({
  id,
  label,
  className,
  type = "text",
  ...props
}) => (
  <div className="relative">
    <input
      type="text"
      id={id}
      name={id}
      placeholder=" "
      className={
        "block px-2.5 pb-2.5 pt-4 w-full text-sm text-black bg-transparent rounded-lg border-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-secondary peer " +
        className
      }
    />
    <label
      htmlFor={id}
      className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-[#EEEEF2] px-2 
      peer-focus:px-2 
      peer-focus:text-secondary 
      peer-placeholder-shown:scale-100 
      peer-placeholder-shown:-translate-y-1/2 
      peer-placeholder-shown:top-1/2 
      peer-focus:top-2 
      peer-focus:scale-75 
      peer-focus:-translate-y-4 
      start-1"
    >
      {label}
    </label>
  </div>
);

export const TextAreaField = ({ id, label, className, ...props }) => (
  <div className="relative w-full">
    <textarea
      id={id}
      name={id}
      rows={5}
      placeholder=" "
      className={
        "peer w-full border-2 border-gray-300 rounded-md px-3 pt-4 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-secondary text-black " +
        className
      }
      {...props}
    />
    <label
      htmlFor={id}
      className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-[#EEEEF2] px-2 
      peer-focus:px-2 
      peer-focus:text-secondary 
      peer-placeholder-shown:scale-100 
      peer-placeholder-shown:top-5 
      peer-focus:top-2 
      peer-focus:scale-75 
      peer-focus:-translate-y-4 
      start-1"
    >
      {label}
    </label>
  </div>
);

export const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full px-6 py-2 flex items-center gap-2 bg-secondary font-semibold w-fit hover:bg-secondary/80 text-white"
    >
      {pending ? (
        <>
          <svg
            className="animate-spin h-4 w-4 text-white/50"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
            />
          </svg>
          <span>Sending...</span>
        </>
      ) : (
        "FREE CONSULTATION"
      )}
    </button>
  );
};

export default function ContactUsSection() {
  const [response, setResponse] = useState(null);

  async function handleSubmit(formData) {
    const res = await submitContactForm(formData);
    setResponse(res);
  }
  // 🔥 Hide message automatically after 2 seconds
  useEffect(() => {
    if (response) {
      const timer = setTimeout(() => {
        setResponse(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [response]);

  return (
    <div className="bg-[#EEEEF2] text-center py-20 space-y-5 px-4 sm:px-6">
      <h2 className="heading1 font-bold !text-secondary mb-3">Contact Us</h2>
      <p className="text-gray-500 w-[60%] md:w-1/4 mx-auto paragraph">
        Ready to transform your digital presence? Reach out to Quantum Cubix
        today for a personalized consultation and a free quote.
      </p>
      <section className="grid grid-cols-1 md:grid-cols-2 container mx-auto ">
        <form action={handleSubmit} className="w-full flex flex-col gap-4">
          {response && (
            <div
              className={`mt-4 p-3 rounded-md text-sm font-medium ${
                response.success
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {response.message}
            </div>
          )}
          <InputField id="name" label="Name" />
          <InputField id="email" label="Email" type="email" />
          <SubjectDropdown />
          <TextAreaField id="message" label="Message" />
          <SubmitButton />
        </form>

        <div className="relative w-full hidden md:block">
          <Image
            src="/images/contact-right.png"
            alt="World map contact locations"
            fill
            className="object-contain"
          />
        </div>
      </section>
    </div>
  );
}
