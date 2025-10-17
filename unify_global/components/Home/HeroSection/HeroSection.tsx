"use client"
import RedDot from "@/components/common/RedDot";
import { MoveUpRight } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
    return (
        <section className="relative w-full overflow-hidden">
            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover -z-10"
            >
                <source src="/images/homepage/video/herosecrion.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 -z-5" />

            {/* Content */}
            <div className="my-12 flex flex-col items-center justify-center md:gap-4 gap-2 xl:w-[40%] lg:w-[60%] sm:w-[70%] w-[90%] mx-auto ">
                <h1 className="font-merriweather font-black main-heading text-white sm:mt-36 mt-20">
                    We are a
                    <span className="text-primary font-black"> Software Development</span>
                    <span className="text-white font-black"> Company</span>
                </h1>
                <div className="text-white/90 heading2 font-normal mt-4">
                    <p>We are your trusted development partner with just one goal in focus — to build products that generate a lasting, profitable impact.</p>
                </div>
            </div>


            <div className="container mx-auto flex sm:items-center items-start sm:flex-row flex-col sm:gap-0 gap-6 sm:justify-between sm:p-4 p-3">

                {/* Text Section */}
                <div className="flex items-center md:gap-4 gap-2">
                    <div className="relative">
                        <div className="bg-primary w-3 h-3 rounded-full" />
                        <div className="w-3 h-3 border border-primary animate-ping rounded-full absolute top-0 left-0 p-[2px]" />
                    </div>
                    <p className="text-white heading4">Clients We’ve Served</p>
                </div>

                {/* Circle CTA */}
                <motion.div
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="border border-primary rounded-full md:h-52 h-30 md:w-52 w-30 flex items-center justify-center flex-col cursor-pointer bg-primary hover:bg-white shadow-lg transition-colors duration-300
               sm:ml-0 ml-auto self-end" // ✅ This handles mobile alignment
                >
                    <div>
                        <MoveUpRight color="#353535" size={40} />
                    </div>
                    <p className="heading4 text-center md:px-4 px-2 font-semibold">Let’s Discuss Your Idea</p>
                </motion.div>

            </div>




        </section>
    );
};

export default HeroSection;
