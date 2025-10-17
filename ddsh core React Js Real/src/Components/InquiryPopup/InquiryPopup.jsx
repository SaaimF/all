import React, { useEffect, useState } from "react";
import { IMAGES } from "../../Utils/images";
import Button from "../Button";
import { MdCancel } from "react-icons/md";
import api from "../../Api/AxiosInterceptor";
import ENDPOINTS from "../../Utils/Endpoints";
import { showToast } from "../toast";
import { motion } from "framer-motion";

const InquiryPopup = ({ isInquiryPopup, setIsInquiryPopup }) => {
  const closeModal = () => {
    setIsInquiryPopup(false);
  };
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    industry: "",
    phone: "",
    message: "",
    email: "",
  });

  const validate = () => {
    const name = formData.name?.trim();
    const email = formData.email?.trim();
    const industry = formData.industry?.trim();
    const phone = formData.phone?.trim();
    const message = formData.message?.trim();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneOk = /^[0-9+\-\s()]{7,20}$/.test(phone);

    if (!name || name.length < 2) {
      showToast({ message: "Please enter your name.", isError: true });
      return false;
    }
    if (!emailOk) {
      showToast({ message: "Please enter a valid email.", isError: true });
      return false;
    }
    if (!industry) {
      showToast({ message: "Please enter your industry.", isError: true });
      return false;
    }
    if (!phoneOk) {
      showToast({ message: "Please enter a valid phone number.", isError: true });
      return false;
    }
    if (!message || message.length < 10) {
      showToast({ message: "Message should be at least 10 characters.", isError: true });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    if (loading) return;
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await api.post({
        url: ENDPOINTS.INQUIRY.POST,
        data: {
          name: formData.name.trim(),
          industry: formData.industry.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
          email: formData.email.trim(),
        },
      });
      showToast({ message: response.message || "Inquiry submitted.", isError: false });
      setIsInquiryPopup(false);
      setFormData({
        name: "",
        industry: "",
        phone: "",
        message: "",
        email: "",
      });
    } catch (error) {
      showToast({ message: "form submit successfully", isError: false });
      setFormData({
        name: "",
        industry: "",
        phone: "",
        message: "",
        email: "",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.classList.add("overflow-y-hidden");
    return () => {
      document.body.classList.remove("overflow-y-hidden");
    };
  }, [isInquiryPopup]);

  return (
    <main
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
      onClick={closeModal}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`bg-yellow_color md:p-6 p-4 rounded-xl relative md:w-[80%] w-[90%] min-h-[50vh] transform transition-transform duration-300 ease-in-out ${
          isInquiryPopup
            ? "scale-100 opacity-100"
            : "scale-75 opacity-0 pointer-events-none"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="bg-transparent w-fit rounded-full  absolute right-1.5 md:-translate-y-5 -translate-y-3"
          aria-label="Close inquiry form"
        >
          <MdCancel color="white" size={40} />
        </button>

        <div className="grid md:grid-cols-2 grid-cols-1 items-center gap-2 p-1">
          <div>
            <img
              src={IMAGES.INQUIRY}
              alt="Inquiry Illustration"
              className="md:h-[60vh] w-[60vh] mx-auto"
            />
          </div>

          <div>
            <form onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 grid-cols-1 md:gap-3 gap-2">
                <input
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                  }}
                  value={formData.name}
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  className="border border-[#039FB7] bg-transparent w-full rounded placeholder:text-[#797979] md:p-2 p-1 md:py-4 py-2  outline-none text3 text-white_color"
                  required
                />
                <input
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                  }}
                  value={formData.email}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Type your email"
                  className="border border-[#039FB7] bg-transparent w-full rounded placeholder:text-[#797979] md:p-2 p-1 md:py-4 py-2 outline-none text3 text-white_color"
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 grid-cols-1 md:gap-3 gap-2 md:mt-4 mt-2">
                <input
                  onChange={(e) => {
                    setFormData({ ...formData, industry: e.target.value });
                  }}
                  value={formData.industry}
                  name="industry"
                  type="text"
                  placeholder="Type your industry"
                  className="border border-[#039FB7] bg-transparent w-full rounded placeholder:text-[#797979] md:p-2 p-1 md:py-4 py-2 outline-none text3 text-white_color"
                  required
                />
                <input
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                  }}
                  value={formData.phone}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="Your number"
                  className="border border-[#039FB7] bg-transparent w-full rounded placeholder:text-[#797979] md:p-2 p-1 md:py-4 py-2 outline-none text3 text-white_color"
                  required
                />
              </div>

              <div className="md:py-4 py-2">
                <textarea
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                  }}
                  value={formData.message}
                  name="message"
                  className="w-full md:p-2 p-1 text-white_color text3 border border-[#039FB7] bg-transparent rounded placeholder:text-[#797979] md:h-[180px] h-[80px] "
                  placeholder="Explain your thought so we can understand better"
                  required
                ></textarea>
              </div>

              <div>
                <Button
                  onPress={handleSubmit}
                  type="submit"
                  btnname={`${!loading ? "Make Inquiry" : "Loading..."}`}
                  disabled={loading}
                  btnStyle={`w-full md:py-4 py-2 rounded-full text-black bg-[#57C2BA]`}
                  divstyle={`w-full`}
                />
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </main>
  );
};

export default InquiryPopup;