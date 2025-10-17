"use client";

import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdCancel } from "react-icons/md";
import {
    FaCode,
    FaMobileAlt,
    FaBug,
    FaBullhorn,
    FaPencilRuler,
    FaPaintBrush,
    FaPlayCircle,
} from "react-icons/fa";
import Link from "next/link";

const allServices = [
    { title: "Website Development", path: "/services/web", icon: <FaCode /> },
    { title: "App Development", path: "/services/app", icon: <FaMobileAlt /> },
    { title: "Graphic Design", path: "/services/graphic-design", icon: <FaPaintBrush /> },
    { title: "Ui/Ux Design", path: "/services/ui-ux", icon: <FaPencilRuler /> },
    { title: "2D & 3D Animation", path: "/services/motion-design", icon: <FaPlayCircle /> },
    { title: "Digital Marketing", path: "/services/digital-marketing", icon: <FaBullhorn /> },
    { title: "Quality Assurance", path: "/services/qa", icon: <FaBug /> },
];

export const StickyServiceDrawer = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const panelRef = useRef(null);

    const filteredServices = allServices.filter(service => service.path !== pathname);

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (panelRef.current && !panelRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen]);

    // Only show on /services/* paths
    if (!pathname.startsWith("/services")) return null;

    return (
        <>
            {/* Sticky Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed top-[34%] right-4 z-[1100] bg-secondary text-white px-2 py-1 rounded-l-md shadow-lg hover:bg-red-700 transition-all text-[14px] animate-pulse cursor-pointer"
            >
                <span className="text-[18px] font-bold">+</span> <span className="font-bold">Services</span>
            </button>

            {/* Drawer Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 z-[2000] bg-black/40 backdrop-blur-sm flex justify-end"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            ref={panelRef}
                            className="w-[85%] sm:w-[400px] bg-white p-6 shadow-xl h-full"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">Other Services</h3>
                                <button onClick={() => setIsOpen(false)}>
                                    <MdCancel size={24} className="text-red-500 hover:scale-110 transition" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                {filteredServices.map((service, index) => (
                                    <Link
                                        key={index}
                                        href={service.path}
                                        className="flex items-center gap-3 text-gray-800 hover:text-secondary font-medium transition"
                                    >
                                        <span className="text-xl text-secondary">{service.icon}</span>
                                        {service.title}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
