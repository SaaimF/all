// import React, { useState } from 'react';
// import { IMAGES } from '../../../Utils/images';

// const FileUploadModal = ({ isOpen, setIsOpen, onFileChange, setCompletedOrder, setIsConfirmed,selectedDisputeId,userId }) => {
//     const [uploadProgress, setUploadProgress] = useState(0);
//     const [isUploading, setIsUploading] = useState(false);
//     const [uploadedImage, setUploadedImage] = useState(null);
//     const [fileName, setFileName] = useState('');

//     const handleClose = () => {
//         if (!isUploading) {
//             setIsOpen(false);
//             setUploadProgress(0);
//             setUploadedImage(null);
//             setFileName('');
//         }
//     };

//     const handleFileChange = async (e) => {
//         const file = e.target.files[0];
//         if (!file) return;

//         if (onFileChange) onFileChange(e);

//         setIsUploading(true);
//         setUploadProgress(0);
//         setUploadedImage(null);
//         setFileName(file.name);

//         const reader = new FileReader();
//         reader.onloadend = () => setUploadedImage(reader.result);
//         reader.readAsDataURL(file);

//         const interval = setInterval(() => {
//             setUploadProgress((prev) => {
//                 if (prev >= 100) {
//                     clearInterval(interval);
//                     setIsUploading(false);

//                     // ✅ Perform your actions when upload completes
//                     setIsOpen(false);            // Close modal
//                     setCompletedOrder(true);     // Mark order as completed
//                     setIsConfirmed(false)

//                     return 100;
//                 }
//                 return prev + 10;
//             });
//         }, 200);
//     };


//     if (!isOpen) return null;

//     console.log("selectedDisputeId Upload File", selectedDisputeId);
//     console.log("userId Upload File", userId);

//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#00000096] bg-opacity-50">
//             <div className="bg-darkblues rounded-xl w-[90%] max-w-md p-6 relative text-lightGray text-center shadow-xl">
//                 {/* Close Button */}
//                 <button
//                     onClick={handleClose}
//                     className="absolute top-3 right-3 text-[#6C7278] text-2xl font-bold cursor-pointer"
//                     disabled={isUploading}
//                 >
//                     &times;
//                 </button>

//                 {/* Title */}
//                 <p className="mb-6 heading4 font-semibold font-poppins mt-10">
//                     Upload the screenshot for the transaction?
//                 </p>

//                 {/* File Upload Label */}
//                 <label
//                     htmlFor="file-upload"
//                     className={`cursor-pointer flex flex-col items-center w-[50%] mx-auto md:p-4 p-2 bg-blackColor rounded-xl hover:border-gray-300 transition ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
//                 >
//                     <img
//                         className="md:w-[32px] w-[13px] object-contain md:mb-2 mb-1"
//                         src={IMAGES.UPLOADICON}
//                         alt="file upload icon"
//                     />
//                     <p className="text-sm text-[#7C7C7C]">Upload your photo</p>
//                     <p className="text-xs text-[#7C7C7C]">Drag and drop files here</p>
//                 </label>

//                 {/* Hidden File Input */}
//                 <input
//                     hidden
//                     type="file"
//                     name="file-upload"
//                     id="file-upload"
//                     onChange={handleFileChange}
//                     disabled={isUploading}
//                     accept="image/*"
//                 />

//                 {/* Progress Bar */}
//                 {isUploading && (
//                     <div className="mt-4 w-[80%] mx-auto">
//                         <div className="h-2 bg-[#2F2F2F] rounded-full overflow-hidden">
//                             <div
//                                 className="h-full bg-yellow rounded-full transition-all duration-300 ease-linear"
//                                 style={{ width: `${uploadProgress}%` }}
//                             ></div>
//                         </div>
//                         <p className="text-sm text-[#A1A1A1] mt-1">
//                             Uploading... {uploadProgress}%
//                         </p>
//                     </div>
//                 )}

//                 {/* Uploaded Preview */}
//                 {uploadedImage && !isUploading && (
//                     <div className="mt-6 flex flex-col items-center gap-3">
//                         <img
//                             src={uploadedImage}
//                             alt="Uploaded Preview"
//                             className="w-28 h-28 object-contain rounded-md border"
//                         />
//                         <p className="text-sm text-[#CCCCCC] truncate w-[80%]">{fileName}</p>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default FileUploadModal;

import React, { useState } from 'react';
import { IMAGES } from '../../../Utils/images';
import api from '../../../api/AxiosInterceptor';
import ENDPOINTS from '../../../Utils/Endpoints';

const FileUploadModal = ({ 
    isOpen, 
    setIsOpen, 
    onFileChange, 
    setCompletedOrder, 
    setIsConfirmed,
    selectedDisputeId,
    userId 
}) => {
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadedImage, setUploadedImage] = useState(null);
    const [fileName, setFileName] = useState('');

    const handleClose = () => {
        if (!isUploading) {
            setIsOpen(false);
            setUploadProgress(0);
            setUploadedImage(null);
            setFileName('');
        }
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (onFileChange) onFileChange(e);

        setIsUploading(true);
        setUploadProgress(0);
        setUploadedImage(null);
        setFileName(file.name);

        const reader = new FileReader();
        reader.onloadend = () => setUploadedImage(reader.result);
        reader.readAsDataURL(file);

        // ✅ Send API request to resolve dispute
        try {
            const formData = new FormData();
            formData.append("userId", userId);
            if (file) {
                formData.append("transc_image", file);
            }

            const response = await api.post(
                {
                    url: `${ENDPOINTS.GETDISPUTED.GET}${selectedDisputeId}/resolve`,
                    data: formData,
                    config: {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    },
                },
                {
                    
                    onUploadProgress: (progressEvent) => {
                        const percent = Math.round(
                            (progressEvent.loaded * 100) / progressEvent.total
                        );
                        setUploadProgress(percent);
                    },
                }
            );

            console.log("Resolve Dispute Response:", response.data);

            // ✅ After success
            setIsUploading(false);
            setIsOpen(false);
            setCompletedOrder(true);
            setIsConfirmed(false);

        } catch (err) {
            console.log("Error resolving dispute:",err);
            setIsUploading(false);
        }
    };

    console.log("selectedDisputeId", selectedDisputeId);
    console.log("userId", userId);

    if (!isOpen) return null;


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#00000096] bg-opacity-50">
            <div className="bg-darkblues rounded-xl w-[90%] max-w-md p-6 relative text-lightGray text-center shadow-xl">
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute top-3 right-3 text-[#6C7278] text-2xl font-bold cursor-pointer"
                    disabled={isUploading}
                >
                    &times;
                </button>

                {/* Title */}
                <p className="mb-6 heading4 font-semibold font-poppins mt-10">
                    Upload the screenshot for the transaction?
                </p>

                {/* File Upload Label */}
                <label
                    htmlFor="file-upload"
                    className={`cursor-pointer flex flex-col items-center w-[50%] mx-auto md:p-4 p-2 bg-blackColor rounded-xl hover:border-gray-300 transition ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
                >
                    <img
                        className="md:w-[32px] w-[13px] object-contain md:mb-2 mb-1"
                        src={IMAGES.UPLOADICON}
                        alt="file upload icon"
                    />
                    <p className="text-sm text-[#7C7C7C]">Upload your photo</p>
                    <p className="text-xs text-[#7C7C7C]">Drag and drop files here</p>
                </label>

                {/* Hidden File Input */}
                <input
                    hidden
                    type="file"
                    name="file-upload"
                    id="file-upload"
                    onChange={handleFileChange}
                    disabled={isUploading}
                    accept="image/*"
                />

                {/* Progress Bar */}
                {isUploading && (
                    <div className="mt-4 w-[80%] mx-auto">
                        <div className="h-2 bg-[#2F2F2F] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-yellow rounded-full transition-all duration-300 ease-linear"
                                style={{ width: `${uploadProgress}%` }}
                            ></div>
                        </div>
                        <p className="text-sm text-[#A1A1A1] mt-1">
                            Uploading... {uploadProgress}%
                        </p>
                    </div>
                )}

                {/* Uploaded Preview */}
                {uploadedImage && !isUploading && (
                    <div className="mt-6 flex flex-col items-center gap-3">
                        <img
                            src={uploadedImage}
                            alt="Uploaded Preview"
                            className="w-28 h-28 object-contain rounded-md border"
                        />
                        <p className="text-sm text-[#CCCCCC] truncate w-[80%]">{fileName}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FileUploadModal;
