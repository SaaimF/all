"use client"

import { Button2 } from '@/components/common/Button'
import React from 'react'
import { motion } from "framer-motion"
import { HiOutlineArrowRight } from 'react-icons/hi'
import ServicesCard from '@/components/common/ServicesCard'
import { ServiceCardData } from '@/utils/dummyData'

const OurServices = () => {
    return (
        <section
            className='bg-center bg-no-repeat bg- '
            style={{ backgroundImage: "url('/images/homepage/servicebg.png')" }}
        >
            {/* Service Heading or btn Start */}
            <div className='container mx-auto md:p-6 p-4' >
                <div className='flex items-center justify-between'>
                    <h4 className='sub-heading font-bold font-merriweather'>Our Services</h4>

                    <motion.button
                        className="flex items-center"
                        initial="rest"
                        whileHover="hover"
                        animate="rest"
                    >
                        {/* Text */}
                        <motion.span
                            variants={{
                                rest: { x: 0 },
                                hover: { x: -1 } // text moves left on hover
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className='heading3'
                        >
                            See all Services
                        </motion.span>

                        {/* Icon with gap and color animation */}
                        <motion.span
                            className="ml-2"
                            variants={{
                                rest: { marginLeft: 4, color: "#353535" }, // normal color
                                hover: { marginLeft: 12, color: "#00f4c5" } // primary color on hover (blue example)
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            style={{ display: "flex" }} // ensure flex styling for icon color
                        >
                            <HiOutlineArrowRight size={28} />
                        </motion.span>
                    </motion.button>
                </div>
            </div>
            {/* Service Heading or btn End */}
            {/* Service Card Data Start */}
            <div className='container mx-auto md:p-6 p-4'>
                <ServicesCard cardData={ServiceCardData} />
            </div>
            {/* Service Card Data End */}
        </section>
    )
}

export default OurServices
