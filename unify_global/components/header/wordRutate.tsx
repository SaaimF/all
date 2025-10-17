"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion"; // Note: use 'framer-motion', not 'motion/react'


interface WordRotateProps {
    words: string[];
    duration?: number;
    motionProps?: any;
    className?: string;
}
export function WordRotate({
    words,
    duration = 1500,
    motionProps = {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -50 },
        transition: { duration: 0.28, ease: "easeOut" },
    },
    className = "capitalize md:text-[14px] text-[12px] font-poppins w-[250px]",
}: WordRotateProps) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, duration);

        return () => clearInterval(interval);
    }, [words, duration]);

    return (
        <div className=" py-2 ">
            <AnimatePresence mode="wait">
                <motion.h1
                    key={words[index]}
                    className={`whitespace-nowrap w-fit ${className}`} // ⬅️ force here
                    {...motionProps}
                >
                    {words[index]}
                </motion.h1>
            </AnimatePresence>
        </div>
    );
}
