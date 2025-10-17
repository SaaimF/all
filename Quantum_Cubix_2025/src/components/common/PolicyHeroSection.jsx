"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { clsx } from "clsx";

export default function PolicyHeroSection({
    title,
    title2,
    highlight1,
    highlight2,
    description,
    ctaText,
    ctaLink,
    backgroundGif,
    floatingImage,
    isBlack = false,
    img,
    highlight3,
    title3,
    position = "center",
}) {
    return (
        <section
            className={clsx(
                "relative w-full  flex items-center justify-center overflow-hidden py-0",
                isBlack ? "bg-card" : "bg-white"
            )}
        >
            {/* Background GIF */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.2 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
            >
                <Image
                    src={backgroundGif}
                    alt="Background GIF"
                    width={1200}
                    height={1200}
                    className="object-cover w-[90%] h-auto"
                />
            </motion.div>

            {/* Main Content */}
            <div className="relative z-10 container mx-auto px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-8 xl:gap-10">
                {/* Left Side Text */}
                <motion.div
                    initial={{ x: -60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
                    className="order-2 md:order-1 max-w-2xl space-y-3 sm:space-y-5"
                >
                    <h1
                        className={clsx(
                            "font-tunnels font-bold leading-[90%]",
                            "text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl",
                            isBlack ? "text-white" : "text-primary"
                        )}
                    >
                        {title} <span className="text-secondary">{highlight1}</span><br />
                        {title2} <span className="text-secondary">{highlight2}</span>
                        {title3} <span className="text-secondary">{highlight3}</span>
                    </h1>

                    {description && (
                        <p
                            className={clsx(
                                "leading-relaxed text-justify",
                                "text-sm sm:text-base md:text-lg text-justify",
                                isBlack ? "text-white/80" : "text-gray-700"
                            )}
                        >
                            {description}
                        </p>
                    )}

                    {ctaText && (
                        <motion.a
                            href={ctaLink}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={clsx(
                                "inline-block font-medium rounded-full transition duration-300",
                                "px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 lg:px-6 lg:py-3",
                                "text-xs sm:text-sm md:text-base lg:text-base",
                                "bg-secondary text-white hover:bg-red-700"
                            )}
                        >
                            {ctaText}
                        </motion.a>
                    )}
                </motion.div>

                {/* Right Side Image */}
                <motion.div
                    initial={{ y: position === "top" ? -80 : 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                    className={clsx(
                        "order-1 md:order-2 relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl",
                        position === "center"
                            ? "translate-y-0"
                            : position === "top"
                                ? "-translate-y-20"
                                : position === "bottom"
                                    ? "translate-y-[5.5rem]"
                                    : ""
                    )}
                >
                    <motion.div
                        animate={{ y: [0, position === "bottom" ? 0 : -15, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    >
                        {floatingImage && (
                            <Image
                                src={floatingImage}
                                alt="Floating Screens"
                                width={1000}
                                height={1000}
                                className="w-full h-auto drop-shadow-2xl scale-60"
                                priority
                            />
                        )}
                    </motion.div>
                </motion.div>
            </div>

        </section>
    );
}
