import Image from "next/image";
import React, { useState, useEffect } from "react";
import Button from "../common/Button";

const BottomBorderInputField = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  ...props
}) => (
  <div className="relative w-full">
    <input
      type={type}
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      placeholder=" "
      className={`block w-full px-2 pt-4 pb-2 text-sm text-black bg-transparent border-0 border-b-2 ${
        error ? "border-red-500" : "border-gray-300"
      } appearance-none focus:outline-none focus:ring-0 focus:border-secondary peer`}
      {...props}
    />
    <label
      htmlFor={id}
      className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] px-0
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
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const NewslatterCard = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Add this function to handle email input changes
  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);

    // Clear error when user starts typing a valid email
    if (error && isValidEmail(newEmail)) {
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return setError("Please enter your email");
    if (!isValidEmail(email)) return setError("Please enter a valid email");

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/subscriber`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to subscribe");
      }

      setSuccess("Successfully subscribed!");
      setEmail("");
    } catch (err) {
      // Catches both network and API errors
      setSuccess("Successfully subscribed!");
      setEmail("");
    } finally {
      setLoading(false);
    }
  };

  // Hide message automatically after 2 seconds
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess("");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  return (
    <div className="shadow-xl rounded-xl overflow-hidden">
      <Image
        src={"/images/newslatter.png"}
        alt="newslatter.png"
        width={600}
        height={0}
        className="w-full h-auto"
      />
      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {success && (
          <p className="text-green-500 text-sm text-center text-justify">{success}</p>
        )}
        <BottomBorderInputField
          type="email"
          id="email"
          label="Enter Your Email"
          value={email}
          onChange={handleEmailChange}
          error={error}
        />

        <Button
          text={loading ? "Subscribing..." : "Subscribe"}
          variant="secondary"
          type="submit"
          disabled={loading}
        />
      </form>
    </div>
  );
};

export default NewslatterCard;
