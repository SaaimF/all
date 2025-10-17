import Divider from "@/components/common/Divider";
import { reviewsData } from "@/utils/dummyData";
import Image from "next/image";
import React from "react";

const Reviews = () => {
    return (
        <section
            className="bg-secondary bg-cover bg-center bg-no-repeat bg-blend-overlay py-12 md:py-24 text-white"
            style={{
                backgroundImage: "url('/images/homepage/reviewbg.png')",
            }}
        >
            <div className="container mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 md:gap-12 gap-8 items-start relative">
                {/* ---------- LEFT SIDE ---------- */}
                <div className="md:space-y-6 space-y-2 max-w-lg lg:sticky lg:top-38">
                    <h2 className="sub-heading font-bold leading-snug">
                        What our Clients Say
                    </h2>
                    <p className="heading3 leading-relaxed\">
                        Hear from our clients about their experiences working with our
                        offshore team and how partnering with a leading software development
                        agency has positively impacted their businesses through expert
                        consulting services.
                    </p>
                </div>

                {/* ---------- RIGHT SIDE (REVIEWS) ---------- */}
                <div className="flex flex-col space-y-4 md:space-y-8 cursor-default">
                    {reviewsData.map((item, ind) => (
                        <div
                            key={ind}
                            className="bg-primary text-gray-900 rounded-2xl p-6 md:p-8 shadow-lg flex items-start space-x-6 group"
                        >
                            <div className="flex-1 space-y-4">
                                {/* Quote Icon */}
                                <Image
                                    src={item.icon}
                                    width={1000}
                                    height={1000}
                                    alt="quote"
                                    className="w-6 md:w-14 md:h-14"
                                />
                                <p className="heading4 font-semibold leading-relaxed text-justify pointer-events-none ">
                                    {item.dec}
                                </p>
                                <Divider
                                    variant="dashed"
                                    color="#fff"
                                    thickness="2px"
                                    margin="1.5rem 0"
                                />


                                <p className="heading3 font-semibold">
                                    – {item.name}
                                </p>
                            </div>

                            {/* Reviewer Image */}
                            <div className="flex-shrink-0">
                                <Image
                                    src={item.image}
                                    width={80}
                                    height={80}
                                    alt={item.name}
                                    className="md:w-[120px] w-[60px] object-contain rounded-full border-4 border-white/40 grayscale transition-all duration-300 ease-in-out group-hover:grayscale-0"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
