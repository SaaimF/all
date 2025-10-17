import React, { useEffect } from 'react';

const TopRightModal = ({ isOpen, setIsOpen, children, modalTitle }) => {
    // useEffect(() => {
    //     if (isOpen) {
    //         document.body.style.overflow = 'hidden';
    //     } else {
    //         document.body.style.overflow = 'auto';
    //     }
    // }, [isOpen]);

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setIsOpen(false)}
            />

            {/* Modal */}
            <div
                className={`fixed top-0 right-0 z-50 w-[90%] sm:w-[500px] h-full overflow-auto bg-white dark:bg-[#1f2937]  shadow-lg transition-transform duration-500 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
            >
                <div className="">
                    {/* Close Button */}
                    <div className="flex items-center justify-between border-b border-[#F0F0F0] md:pb-2 pb-1 md:mt-2 ">
                        <span className='text1 text-lightGray font-roboto md:ml-4 ml-2' >
                            {modalTitle}
                        </span>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-gray-500 hover:text-black dark:hover:text-white heading3 md:mr-4 mr-2"
                        >
                            &times;
                        </button>
                    </div>

                    {/* Modal Content */}
                    <div className="mt-2">{children}</div>
                </div>
            </div>
        </>
    );
};

export default TopRightModal;
