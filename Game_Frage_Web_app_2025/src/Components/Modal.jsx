import React, { useState } from 'react';
import { IMAGES } from '../Utils/images';
import Button from './Button';

const Modal = ({ isOpen, setIsOpen, aproved, handeleAction }) => {
  const handleClose = () => setIsOpen(false);
  const [rejectionReason, setRejectionReason] = useState(null);

  const handelSubmitRejection = async () => {
    try {
      await handeleAction("rejected", rejectionReason);
      handleClose(); // Close the modal after action completes
    } catch (err) {
      console.error("Error submitting rejection:", err);
    }
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000bb] bg-opacity-0">
          <div className="relative p-4 w-full max-w-2xl max-h-full">
            <div className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700">
              {/* Header */}
              <button
                onClick={handleClose}
                className="text-gray-400 w-full rounded-lg text-sm px-4 pt-4 inline-flex justify-end items-end cursor-pointer"
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 1l6 6m0 0l6 6M7 7l6-6M7 7L1 13"
                  />
                </svg>
                <span className="sr-only">Close modal</span>
              </button>

              <div>
                <h3 className="heading2 font-dmSans text-lightGray font-semibold text-center md:mb-6 mb-3">
                  {aproved ? "Post Approved Successfully!" : "Please Select a reason for Rejection"}
                </h3>
              </div>

              {/* Body */}
              <div className="p-4 md:p-5">
                {aproved ? (
                  <div className="flex items-center justify-center md:mb-6 mb-3">
                    <img
                      src={IMAGES.APROVED}
                      alt="approved"
                      className="md:w-[244px] w-[122px] mx-auto object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex items-center w-full justify-center">
                    <textarea
                      onChange={(e) => setRejectionReason(e.target.value)}
                      className="border text-lightGray px-1 border-lightGray rounded-lg md:w-[80%] w-[90%] md:h-[200px] h-[100px]"
                    />
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-center p-4 md:p-5">
                <Button
                  onPress={aproved ? handleClose : handelSubmitRejection}
                  btnname={aproved ? "Done" : "Submit"}
                  btnStyle={`border md:w-[30%] w-[15%] md:h-[57px] cursor-pointer h-[26px] mx-auto flex items-center justify-center rounded-lg font-semibold font-doSis heading4 bg-gradient-to-r from-yellow via-goldenrod to-yellow`}
                  divstyle={`w-full`}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Modal;
