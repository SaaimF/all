'use client';

import { nav_link } from '@/utils/dummyData';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from '../common/Button';

const Header = () => {
    const currentPath = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [showHeader, setShowHeader] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    const toggleMenu = () => setIsOpen(prev => !prev);

    // Detect Scroll Direction
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScrollY && window.scrollY > 50) {
                // Scroll Down → Hide
                setShowHeader(false);
            } else {
                // Scroll Up → Show
                setShowHeader(true);
            }
            setLastScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <AnimatePresence >
            {showHeader && (
                <motion.header
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="fixed md:top-12 w-full z-50 bg-lightbg/40 backdrop-blur-md border-b border-white/10"
                >
                    <main className="container mx-auto p-4 md:p-6">
                        {/* GRID CONTAINER */}
                        <div className="grid grid-cols-12 items-center w-full">

                            {/* Logo (20%) */}
                            <div className="col-span-6 lg:col-span-2 flex items-center">
                                <Image
                                    src="/images/logo.png"
                                    width={1000}
                                    height={1000}
                                    alt="Logo"
                                    className="w-[140px] sm:w-[180px] lg:w-[12vw] h-auto"
                                />
                            </div>

                            {/* Desktop Nav (60%) */}
                            <ul className="hidden lg:flex col-span-8 items-center justify-center gap-[20px] xl:gap-[28px] heading4">
                                {nav_link.map((item, ind) => {
                                    const isActive = currentPath === item?.path;
                                    return (
                                        <li key={ind}>
                                            <Link
                                                href={item?.path}
                                                className={`
                                                    py-2 transition-colors duration-200
                                                    ${isActive ? 'text-primary font-semibold uppercase cursor-default' : 'text-white'}
                                                    hover:text-primary
                                                `}
                                            >
                                                {item?.title}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>

                            {/* Desktop Button / Mobile Toggle (20%) */}
                            <div className="col-span-6 lg:col-span-2 flex justify-end">
                                {/* Desktop Button */}
                                <div className="hidden lg:block">
                                    <Button className="border-white hover:border-primary lg:heading4 lg:px-[20px] font-semibold cursor-pointer" >
                                        Request a Quote
                                    </Button>
                                </div>

                                {/* Mobile Menu Toggle */}
                                <div className="lg:hidden">
                                    <button
                                        onClick={toggleMenu}
                                        className={`focus:outline-none cursor-pointer ${isOpen ? 'rotate-12 transition-all duration-700 ease-linear ' : '-rotate-180 transition-all duration-700 ease-linear'}`}
                                    >
                                        {!isOpen ? <Menu color='white' size={32} /> : <X color='white' size={32} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Mobile Menu */}
                        <AnimatePresence>
                            {isOpen && (
                                <motion.ul
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="lg:hidden flex flex-col text-center gap-4 overflow-hidden heading3 absolute bg-black/80 backdrop-blur-md w-full z-50 left-0 md:top-22 pb-4"
                                >
                                    {nav_link.map((item, ind) => {
                                        const isActive = currentPath === item?.path;
                                        return (
                                            <li key={ind}>
                                                <Link
                                                    href={item?.path}
                                                    onClick={() => setIsOpen(false)}
                                                    className={`
                                                        block py-2 transition-colors duration-200
                                                        ${isActive ? 'heading-primary heading4 font-semibold capitalize text-primary ' : 'text-white hover:heading-primary'}
                                                    `}
                                                >
                                                    {item?.title}
                                                </Link>
                                            </li>
                                        );
                                    })}

                                    {/* Mobile Button */}
                                    <li>
                                        <Button className='border-white hover:border-primary lg:heading4 lg:px-[20px] font-semibold cursor-pointer'>Request a Quote</Button>
                                    </li>
                                </motion.ul>
                            )}
                        </AnimatePresence>
                    </main>
                </motion.header>
            )}
        </AnimatePresence>
    );
};

export default Header;
