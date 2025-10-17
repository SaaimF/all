"use client";
import clsx from "clsx";
import Link from "next/link";
import React from "react";

// Variant Styles
const variantStyles = {
  primary: {
    bg: "bg-primary text-white hover:bg-primary/90",
    ring: "focus:ring-primary",
  },
  secondary: {
    bg: "bg-secondary text-white hover:bg-secondary/80",
    ring: "focus:ring-secondary",
  },
  outline: {
    bg: "border border-gray-300 text-black hover:bg-gray-100",
    ring: "focus:ring-gray-400",
  },
  danger: {
    bg: "bg-red-600 text-white hover:bg-red-700",
    ring: "focus:ring-red-500",
  },
};

const Button = ({
  text,
  onClick,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  target = "_self",
  rel,
}) => {
  const styles = variantStyles[variant] || variantStyles.primary;

  const baseClasses = clsx(
    // Responsive padding (smaller across breakpoints)
    "px-3 py-1.5 sm:px-3.5 sm:py-2 md:px-4 md:py-2.5 lg:px-5 lg:py-3 xl:px-6 xl:py-3.5 w-fit",
    // Responsive font sizes (smaller scale)
    "text-xs sm:text-sm md:text-sm lg:text-base xl:text-base",
    // Core styles
    "rounded-xl font-medium transition-colors duration-300 focus:outline-none focus:ring-2",
    styles.bg,
    styles.ring,
    disabled && "opacity-50 cursor-not-allowed",
    className
  );

  if (href && !disabled) {
    return (
      <Link href={href} target={target} rel={rel} className={baseClasses}>
        {text}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {text}
    </button>
  );
};

export default Button;
