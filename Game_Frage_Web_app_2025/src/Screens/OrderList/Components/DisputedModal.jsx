import React from 'react';

const DisputedModal = ({ isOpen, setIsOpen, onCancel, userType, setIsConfirmed }) => {

    const handleClose = () => setIsOpen(false);



    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0000007a] bg-opacity-0">
            <div className="bg-darkblues rounded-xl w-[90%] h-[200px] max-w-md p-6 relative text-lightGray text-center shadow-xl">
                {/* Close button */}
                <button
                    onClick={handleClose}
                    className="absolute top-3 right-3 text-[#6C7278] font-semibold pre-heading cursor-pointer"
                >
                    &times;
                </button>

                {/* Title */}
                <h2 className="heading3 font-doSis font-semibold mb-4">Warning</h2>

                {/* Description */}
                <p className="mb-6 text-sm md:text-base">
                    {userType === "Buyer" ? "Are you sure you want to refund Buyer?" : "Are you sure you want to refund Seller?"}
                </p>

                {/* Action buttons */}
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => {
                            handleClose();
                            setIsConfirmed(true)
                        }}
                        className="bg-gradient-to-r cursor-pointer from-yellow via-goldenrod to-yellow text-black font-bold py-2 px-6 rounded-full hover:opacity-90 transition"
                    >
                        Yes
                    </button>
                    <button
                        onClick={onCancel || handleClose}
                        className="bg-gradient-to-r cursor-pointer from-yellow via-goldenrod to-yellow text-black font-bold py-2 px-6 rounded-full hover:opacity-90 transition"
                    >
                        No
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DisputedModal;
