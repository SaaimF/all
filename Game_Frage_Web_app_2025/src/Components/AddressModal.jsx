import React, { useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import api from "../api/AxiosInterceptor";
import ENDPOINTS from "../Utils/Endpoints";
import { showToast } from "./ShowToast";

const AddressModal = ({ isOpen, onClose, onApprove, onReject, btn, addressData, getApprovedKyc }) => {
    if (!isOpen) return null;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isActivated, setIsActivated] = useState(false)
    const handleOpen = () => setIsModalOpen(true);


    const handeleAction = async (status, rejectionMessage) => {
        try {
            const response = await api.put({
                url: `${ENDPOINTS.KYCUPDATE.PUT}/${addressData?.id}`,
                data: {
                    status: status,
                    rejection_reason: rejectionMessage
                }
            });
            if (response) {
                showToast({ isError: false, message: response?.message })
                getApprovedKyc()
                onClose()
            }
        } catch (error) {
            console.log(error);
        }
    }




    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#00000065] bg-opacity-50 px-4">
                <div className="bg-darkblues text-white rounded-xl shadow-lg max-w-sm w-full p-6 relative">
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 cursor-pointer text-gray-400 hover:text-white text-heading3"
                    >
                        &times;
                    </button>

                    {/* Modal Content */}
                    <h2 className="text-lg font-semibold text-center mb-4 border-b">Address</h2>
                    <p className="text-center leading-relaxed">
                        {addressData?.address}
                    </p>

                    {/* Buttons */}
                    {
                        btn && (
                            <div className="flex justify-center gap-4 items-center mt-6 md:flex-nowrap flex-wrap">
                                <Button
                                    onPress={() => {
                                        handleOpen();
                                        setIsActivated(false);
                                    }}
                                    handeleAction={handeleAction}
                                    btnname="Reject"
                                    btnStyle="cursor-pointer text-lightGray bg-jasper md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik"
                                    divstyle={`md:w-[30%] w-full`}
                                />
                                <Button
                                    onPress={() => {
                                        handleOpen();
                                        setIsActivated(true);
                                    }}
                                    btnname={`Approve`}
                                    btnStyle={`cursor-pointer bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor  mx-auto w-full md:py-2 py-1 rounded-sm text2 font-rubik`}
                                    divstyle={`md:w-[30%] w-full`}
                                />
                            </div>
                        )
                    }

                </div>
            </div>


            {/* Modal  */}
            <div className=''>
                {
                    isModalOpen && (
                        <Modal
                            isOpen={isModalOpen}
                            setIsOpen={setIsModalOpen}
                            aproved={isActivated}
                            handeleAction={handeleAction}
                        />


                    )
                }
            </div>
        </>
    );
};

export default AddressModal;
