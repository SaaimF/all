import React, { useRef, useState } from "react";
import { IMAGES } from "../../Utils/images";

const InputField = ({
  label,
  name,
  required = false,
  placeholder,
  type = "text",
  onChange,
}) => (
  <div className="flex flex-col gap-2 w-full">
    <label htmlFor={name} className="text-white text-sm font-medium">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      className="px-4 py-3 text-sm bg-transparent border border-gray-500 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-secondaryColor placeholder:text-gray-400"
      required={required}
      onChange={onChange}
    />
  </div>
);

const RightSection = ({ jobId }) => {
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) setUploadedFile(file);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    const payload = {
      name: `${formData.firstName} ${formData.lastName}`,
      phone: formData.phone,
      email: formData.email,
      job: jobId,
      position: formData.position,
      experience: formData.experience,
    };

    try {
      const res = await fetch("https://api.devdesignstudiohub.com/api/add-jobapp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Bearer <YOUR_JWT_OR_API_TOKEN_IF_NEEDED>", // Replace this
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to submit form");
      const result = await res.json();
      setSuccessMsg("Application submitted successfully!");
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="w-full bg-background rounded-2xl p-8 md:p-10 md:order-2 order-1"
      onSubmit={handleSubmit}
    >
      <div className="w-full max-w-[90%] mx-auto">
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-6">Reach Us</h2>

        <div className="grid md:grid-cols-2 grid-cols-1 gap-4 mb-4">
          <InputField
            label="First Name"
            name="firstName"
            placeholder="Enter your first name"
            required
            onChange={handleChange}
          />
          <InputField
            label="Last Name"
            name="lastName"
            placeholder="Enter your last name"
            required
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-4">
          <InputField
            label="Email Address"
            name="email"
            placeholder="Enter your email"
            type="email"
            required
            onChange={handleChange}
          />
          <InputField
            label="Phone Number"
            name="phone"
            placeholder="Enter your phone number"
            onChange={handleChange}
          />
          <InputField
            label="Position"
            name="position"
            placeholder="Enter the position you're applying for"
            onChange={handleChange}
          />
          <InputField
            label="Experience"
            name="experience"
            placeholder="Your years of experience"
            onChange={handleChange}
          />
        </div>

        {/* File Upload */}
        <div
          className={`mt-6 w-full h-[140px] border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition ${
            dragOver ? "border-secondaryColor bg-gray-800" : "border-gray-500"
          }`}
          onClick={() => fileInputRef.current.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileSelect}
            className="hidden"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
          />
          <img
            src={IMAGES.UPLOADICON}
            alt="Upload Icon"
            className="w-[30px] h-[30px] object-contain mb-2"
          />
          <p className="text-sm text-gray-300">
            {uploadedFile ? uploadedFile.name : "Upload file or drag and drop here"}
          </p>
        </div>

        {/* Submit Button */}
        <div className="mt-8 text-center">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-secondaryColor text-white text-sm font-medium py-3 px-10 rounded-2xl transition-colors duration-300 hover:bg-white hover:text-dark_gray_color"
          >
            {loading ? "Submitting..." : "Submit Form"}
          </button>
        </div>

        {/* Success / Error */}
        {successMsg && (
          <p className="text-green-400 mt-4 text-sm text-center">{successMsg}</p>
        )}
        {errorMsg && (
          <p className="text-red-500 mt-4 text-sm text-center">{errorMsg}</p>
        )}
      </div>
    </form>
  );
};

export default RightSection;
