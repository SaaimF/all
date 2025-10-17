"use client";

import React from "react";
import { motion } from "framer-motion";
import { IconType } from "react-icons";

type AnimatedButtonProps = {
    text: string; // button label
    icon?: IconType; // optional icon component from react-icons
    textColor?: string; // normal text color
    hoverColor?: string; // icon/text color on hover
    fontSize?: string; // Tailwind size e.g. 'text-lg'
    iconSize?: number; // icon size in pixels
    className?: string; // extra classes
    onClick?: () => void; // click handler
};

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
    text,
    icon: Icon,
    textColor = "#fff",
    hoverColor = "#00f4c5",
    fontSize = "text-base",
    iconSize = 24,
    className = "",
    onClick,
}) => {
    return (
        <motion.button
            className={`flex items-center ${className}`}
            initial="rest"
            whileHover="hover"
            animate="rest"
            onClick={onClick}
        >
            {/* Text */}
            <motion.span
                variants={{
                    rest: { x: 0, color: textColor },
                    hover: { x: -2, color: textColor },
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`${fontSize} font-semibold`}
            >
                {text}
            </motion.span>

            {/* Icon */}
            {Icon && (
                <motion.span
                    className="ml-2"
                    variants={{
                        rest: { marginLeft: 6, color: textColor },
                        hover: { marginLeft: 12, color: hoverColor },
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{ display: "flex" }}
                >
                    <Icon size={iconSize} />
                </motion.span>
            )}
        </motion.button>
    );
};

export default AnimatedButton;
