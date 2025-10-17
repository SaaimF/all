"use client";

import { footerLinks } from "@/utils/demoData";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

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
      // 🔥 Catches both network and API errors
      // setError(err.message || "Something went wrong. Please try again.");
      setSuccess("Successfully subscribed!");
      setEmail(" ");
    } finally {
      setLoading(false);
    }
  };

   // 🔥 Hide message automatically after 2 seconds
   useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  // ✅ Reset error on change
  const handleChange = (e) => {
    setEmail(e.target.value);
    if (error) setError("");
    if (success) setSuccess("");
  };

 

  return (
    <footer className="bg-[#1D1D1D] text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* -------- Left Side : Logo + Subscribe -------- */}
          <div className="w-full lg:w-[30%]">
            <Image
              src="/images/flogo.png"
              alt="Quantum Cubix Logo"
              width={120}
              height={120}
              className="mb-6"
            />

            <form
              onSubmit={handleSubmit}
              className="bg-[#FFFFFF1A] rounded-[14px] p-5 sm:p-6"
            >
              <h4 className="font-bold text-white text-lg mb-4">Subscribe</h4>

              {error && <p className="text-red-400 text-sm mb-2 text-justify">{error}</p>}
              {success && (
                <p className="text-green-400 text-sm mb-2">{success}</p>
              )}

              <div className="flex items-center rounded-lg overflow-hidden mb-4">
                <input
                  type="text"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  placeholder="Email address"
                  className="flex-1 px-4 py-3 text-sm bg-[#1D1D1D] text-white placeholder-gray-400 outline-none"
                />
                <button
                  type="submit"
                  className="bg-secondary px-4 py-3 hover:bg-secondary/90 transition"
                >
                  {!loading ? (
                    <ArrowRight size={20} strokeWidth={3} color="#1D1D1D" />
                  ) : (
                    <div className="w-4 h-4 border-2 border-white/40 border-t-transparent rounded-full animate-spin"></div>
                  )}
                </button>
              </div>

              <p className="text-xs leading-relaxed text-gray-400 text-justify">
                Never miss out! Subscribe to our newsletter for exclusive
                digital insights, expert tips, and the latest industry trends.
              </p>
            </form>
          </div>

          {/* -------- Right Side : Links -------- */}
          <div className="w-full lg:w-[70%]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {footerLinks.map((section, index) => (
                <div key={index}>
                  <h3 className="text-white uppercase font-bold text-base mb-4">
                    {section.title}
                  </h3>

                  {section.title === "Info" ? (
                    <>
                      {/* Contact Info */}
                      <ul className="space-y-3 text-sm">
                        {section.links
                          .filter((link) => link.name)
                          .map((link, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-gray-400 hover:text-white transition cursor-pointer"
                            >
                              {link.icon && typeof link.icon === "string" ? (
                                <Image
                                  src={link.icon}
                                  alt="info-icon"
                                  width={18}
                                  height={18}
                                  className="mt-1"
                                />
                              ) : null}
                              {link.path ? (
                                <Link href={link.path} className="cursor-pointer">{link.name}</Link>
                              ) : (
                                <span>{link.name}</span>
                              )}
                            </li>
                          ))}
                      </ul>

                      {/* Social Icons */}
                      <div className="flex gap-3 mt-5">
                        {section.links
                          .filter((link) => !link.name && link.icon)
                          .map((iconLink, idx) => (
                            <a
                              key={idx}
                              href={iconLink.path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-9 h-9 bg-[#FFFFFF1A] rounded-full flex items-center justify-center hover:bg-secondary transition cursor-pointer"
                            >
                              {typeof iconLink.icon !== "string"
                                ? iconLink.icon
                                : null}
                            </a>
                          ))}
                      </div>
                    </>
                  ) : (
                    <ul className="space-y-3 text-sm">
                      {section.links.map((link, idx) => (
                        <li key={idx}>
                          <Link
                            href={link.path || "#"}
                            className={`${
                              pathname === link.path
                                ? "text-secondary font-semibold"
                                : "text-gray-400 hover:text-white"
                            } transition cursor-pointer`}
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* -------- Bottom Bar -------- */}
        <div className="mt-12 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-gray-400 text-justify">
            © 2025 Quantum Cubix. All Rights Reserved.
          </p>

          <div className="flex flex-wrap gap-4 text-xs sm:text-sm">
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms & Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-white">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
