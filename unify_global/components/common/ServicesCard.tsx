"use client"

import React from "react"
import Image from "next/image"
import { motion, Variants } from "framer-motion"

// Props ke liye type define
type ServiceCardType = {
    title: string
    image: string
    icon: string
    dec: string
}

interface ServicesCardProps {
    cardData: ServiceCardType[]
}

// Variants for animation
const cardVariants: Variants = {
    hidden: { opacity: 0, y: 100 },
    visible: (custom: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: custom * 0.2, type: "spring", stiffness: 60 },
    }),
}

const ServicesCard: React.FC<ServicesCardProps> = ({ cardData }) => {
    return (
        <section>
            <div className="grid md:grid-cols-2 md:grid-rows-10 gap-4">
                {cardData.map((card, i) => (
                    <motion.div
                        key={i}
                        className={
                            `bg-transparent overflow-hidden transition-shadow duration-300  
                            ${i === 0 ? "md:row-span-4 md:col-start-1 md:row-start-1" : ""}
                            ${i === 1 ? "md:row-span-4 md:col-start-2 md:row-start-2" : ""}
                            ${i === 2 ? "md:row-span-4 md:col-start-1 md:row-start-6" : ""}
                            ${i === 3 ? "md:row-span-4 md:col-start-2 md:row-start-7" : ""}
                            ${i === 4 ? "md:row-span-4 md:col-start-1 md:row-start-11" : ""}
                            ${i === 5 ? "md:row-span-4 md:col-start-2 md:row-start-12" : ""}`
                        }
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={cardVariants}
                    // 👇 grid positions conditionally apply karenge
                    >
                        {/* Service Image */}
                        <div className="w-full">
                            <Image
                                src={card.image}
                                alt={card.title}
                                width={1000}
                                height={1000}
                                className="object-contain w-[700px] mx-auto"
                                priority={i === 0}
                            />
                        </div>

                        {/* Content */}
                        <div className="p-5 z-10">
                            {/* Icon */}
                            <div className="mb-3">
                                <Image
                                    src={card.icon}
                                    alt={`${card.title} icon`}
                                    width={70}
                                    height={70}
                                    className="object-contain"
                                />
                            </div>

                            <h3 className="sub-heading font-bold text-gray-800 mb-2">
                                {card.title}
                            </h3>
                            <p className="text-gray-600 heading3 leading-relaxed">
                                {card.dec}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

        </section>
    )
}

export default ServicesCard
