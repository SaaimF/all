import React, { useState, useRef, useEffect } from 'react';
import { IMAGES } from '../Utils/images';

const notifications = [
    {
        id: 1,
        title: 'Lorem Ipsum',
        amount: '₹140',
        date: 'Nov 15,2023',
        status: 'Verification',
    },
    {
        id: 2,
        title: 'Lorem Ipsum',
        amount: '₹140',
        date: 'Nov 15,2023',
        status: 'Escrow',
    },
    {
        id: 3,
        title: 'Lorem Ipsum',
        amount: '₹140',
        date: 'Nov 15,2023',
        status: 'Dispute',
    },
    {
        id: 4,
        title: 'Lorem Ipsum',
        amount: '₹140',
        date: 'Nov 15,2023',
        status: 'Escrow',
    },
];

const NotificationDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="flex justify-center">
            <div className="relative" ref={dropdownRef}>
                <button onClick={() => setIsOpen(!isOpen)} className="relative z-10 block cursor-pointer">
                    <img
                        src={IMAGES.NOTIFICATIONICON}
                        alt={IMAGES.NOTIFICATIONICON}
                        className="md:w-[24px] w-[12px] object-contain"
                    />
                </button>

                {isOpen && (
                    <div className="absolute sm:right-0 md:-right-28 -right-20 mt-4 bg-blackColor text-lightGray rounded-md shadow-lg z-20 md:w-[500px] w-72 overflow-hidden">
                        {/* Header */}
                        <div className="flex justify-between items-center px-4 py-3 ">
                            <h3 className="heading4 font-rubik font-semibold">Notifications</h3>
                            <button onClick={() => setIsOpen(false)} className='cursor-pointer'>
                                <span className="">
                                    <img
                                        src={IMAGES.CANCELICON}
                                        alt={IMAGES.CANCELICON}
                                        className="md:w-[24px] w-[18px] object-contain"
                                    />
                                </span>
                            </button>
                        </div>

                        {/* Notifications List */}
                        <div className="max-h-[400px] overflow-y-auto p-4">
                            {notifications.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex mb-2 rounded-lg justify-between items-center p-4 bg-darkblues"
                                >
                                    <div className="flex gap-3 items-center">
                                        <div className="md:w-[64px] w-[32px] h-[32px] md:h-[64px] bg-gray-500 rounded-md"></div>
                                        <div>
                                            <h4 className="font-openSans text1 font-semibold">{item.title}</h4>
                                            <p className="font-openSans text2 font-semibold">{item.amount}</p>
                                            <p className="font-openSans text3 font-semibold text-[#E5E5E5CC]">{item.date}</p>
                                        </div>
                                    </div>
                                    <span className="bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor px-2 py-1 rounded-md font-openSans font-semibold text3">
                                        {item.status}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="flex justify-between items-center px-4 py-3 bg-blackColor">
                            <button className="text2 font-inter font-medium text-lightGray flex items-center gap-1">
                                ✓ MARK ALL AS READ
                            </button>
                            <button className="bg-gradient-to-r from-yellow via-goldenrod to-yellow text-black font-semibold px-4 py-2 rounded-md text-sm hover:bg-yellow-500">
                                VIEW ALL
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotificationDropdown;
