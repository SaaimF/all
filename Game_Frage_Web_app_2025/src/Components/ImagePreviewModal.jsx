import React from "react";

const ImagePreviewModal = ({ isOpen, onClose, imageSrc }) => {
    if (!isOpen) return null; // Don't render if closed
    const imgpath = import.meta.env.VITE_APP_BASE_URL;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-60"
            onClick={onClose} // Click outside to close
        >
            <div
                className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full p-4"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-text-gray-900 hover:text-gray-900 hover:bg-gray-200 rounded-full p-1"
                >
                    <svg
                        className="w-6 h-6"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 
                 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 
                 10l4.293 4.293a1 1 0 01-1.414 1.414L10 
                 11.414l-4.293 4.293a1 1 0 
                 01-1.414-1.414L8.586 10 4.293 
                 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        ></path>
                    </svg>
                </button>

                {/* Image Preview */}
                <div className="flex justify-center items-center p-4">
                    {imageSrc ? (
                        <img
                            src={`${imgpath}${imageSrc}`}
                            // src={`${imageSrc}`}
                            alt="Preview"
                            className="max-h-[70vh] max-w-full object-contain rounded-lg shadow-md"
                        />
                    ) : (
                        <p className="text-gray-500">No image to preview</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImagePreviewModal;
