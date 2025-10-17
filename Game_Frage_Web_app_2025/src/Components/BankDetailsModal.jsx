import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { FaRegCopy } from "react-icons/fa";
import Button from "./Button";
import Modal from "./Modal";
import api from "../api/AxiosInterceptor";
import ENDPOINTS from "../Utils/Endpoints";
import { showToast } from "./ShowToast";

const BankDetailsModal = ({ isOpen, onClose, onApprove, onReject, btn, bankDetail, kycApproved, getApprovedKyc, setBankDetails }) => {
    if (!isOpen) return null;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isActivated, setIsActivated] = useState(false)
    const handleOpen = () => {
        setIsModalOpen(true)
        kycApproved()
    };



    const handeleAction = async (status, rejectionMessage) => {
        try {
            const response = await api.put({
                url: `${ENDPOINTS.KYCUPDATE.PUT}/${bankDetail?.id}`,
                data: {
                    status: status,
                    rejection_reason: rejectionMessage
                }
            });
            if (response) {
                showToast({ isError: false, message: response?.message })
                getApprovedKyc()
                setBankDetails(false)
            }
        } catch (error) {
            console.log(error);
        }
    }










    return (
        <>
            <div className="fixed inset-0 z-50 bg-[#0000007c] bg-opacity-60 flex items-center justify-center">
                <div className="bg-darkblues text-white rounded-2xl p-6 w-[90%] md:w-[500px] relative">
                    {/* Close Button */}
                    <button onClick={onClose} className="absolute cursor-pointer top-4 right-4 text-gray-400 hover:text-white text-xl">
                        <IoMdClose />
                    </button>

                    {/* Title */}
                    <h2 className="text-2xl font-semibold text-center mb-6 border-b">Bank Details</h2>

                    {/* Details */}
                    <div className="space-y-4">
                        <DetailRow label="Account Name" value={bankDetail.accountName} />
                        <DetailRow label="Account Number" value={bankDetail.accountNumber} />
                        <DetailRow label="Bank" value={bankDetail.bankName} copy={false} />
                        <DetailRow label="Branch Code" value={bankDetail.branchCode} copy={false} />
                        <DetailRow label="Account type" value={bankDetail.accountType} copy={false} />
                    </div>

                    {/* Buttons */}
                    {
                        btn && (
                            <div className="flex justify-center items-center mt-8 gap-4">
                                <Button
                                    onPress={() => {
                                        setIsModalOpen(true)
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

const DetailRow = ({ label, value, copy = true }) => (
    <div className="flex justify-between items-center">
        <span className="text-sm text-gray-300">{label}</span>
        <div className="flex items-center gap-2 text-white text-sm">
            <span>{value}</span>
            {copy && (
                <FaRegCopy
                    className="cursor-pointer text-gray-300 hover:text-white"
                    onClick={() => navigator.clipboard.writeText(value)}
                />
            )}
        </div>
    </div>
);

export default BankDetailsModal;
