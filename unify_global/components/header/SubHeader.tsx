'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { WordRotate } from './wordRutate';
import RedDot from '../common/RedDot';
import { subHeaderSocialLink } from '@/utils/dummyData';
import { AnimatePresence, motion } from 'framer-motion';

const SubHeader = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <div className='bg-secondary'>
            <main className="container mx-auto p-2">
                <div className="flex items-center justify-between flex-wrap gap-y-4 ">

                    {/* ✅ Whatsapp Number */}
                    <div className="flex items-center gap-3">
                        <Image
                            src="/images/subheader/whatsappicon.png"
                            width={22}
                            height={22}
                            alt="whatsappicon"
                            className="object-contain"
                        />
                        <span className='text1 text-white'>+1 (456) 654 6546</span>
                    </div>

                    {/* ✅ Word Rotate Section */}
                    <div className="hidden md:flex flex-col items-center text-center md:flex-row gap-1 md:gap-2 w-[280px]">
                        <div className="flex items-center gap-2 paragraph !text-white">
                            WE
                            <RedDot />
                        </div>
                        <WordRotate
                            className="paragraph uppercase font-poppins !text-white"
                            words={[
                                'Unlock potential',
                                'feed and fuel growth',
                                'amplify your message',
                                'turn vision into value',
                                'are a gateway to success',
                            ]}
                        />
                    </div>

                    {/* ✅ Social Icons with Tooltip */}
                    <div className="flex items-center md:gap-[30px] gap-[10px] relative">
                        {subHeaderSocialLink.map((item, ind) => (
                            <div key={item?.tooltip ?? ind} className="relative group flex flex-col items-center">
                                <Link href={item?.path}>
                                    <Image
                                        src={item?.icon}
                                        width={24}
                                        height={24}
                                        alt={item?.tooltip}
                                        className={` ${ind === 4 ? "md:w-[28px] w-[20px] md:h-" : "md:w-[24px] w-[20px] md:h-[24px]"}   cursor-pointer`}
                                    />
                                </Link>
                                <div className="absolute top-full mt-2 px-2 py-1 bg-black text-white text-xs rounded whitespace-nowrap hidden opacity-0 group-hover:flex group-hover:opacity-100 transition-opacity duration-300 z-10">
                                    {item?.tooltip}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </main>
        </div>
    );
};

export default SubHeader;
