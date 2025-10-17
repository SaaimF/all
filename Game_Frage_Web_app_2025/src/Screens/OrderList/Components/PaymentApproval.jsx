import React, { useEffect } from 'react'
import { IMAGES } from '../../../Utils/images'
import Button from '../../../Components/Button'
import { useState } from 'react';
import Modal from '../../../Components/Modal';
import { concateName } from '../../../Utils/generalfunctions';
import api from '../../../api/AxiosInterceptor';
import ENDPOINTS from '../../../Utils/Endpoints';
import ImagePreviewModal from '../../../Components/ImagePreviewModal';
import { showToast } from '../../../Components/ShowToast';
import { useNavigate } from 'react-router-dom';

const PaymentApproval = ({ setSelectedModal, selectedId, getOrderListData }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isActivated, setIsActivated] = useState(false)
    const [paymentDetails, setPaymentDetails] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [viewImage, setViewImage] = useState(null)
    const navigate = useNavigate()
    const imgpath = import.meta.env.VITE_APP_BASE_URL;
    const handleOpen = () => setIsOpen(true);

    const handel_payment_details = async () => {
        try {
            const response = await api.get({ url: `${ENDPOINTS.GETORDERLISTS.GET}/${selectedId}` });
            setPaymentDetails(response)
        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        handel_payment_details()
    }, [])

    const handelPreview = (img) => {
        setIsModalOpen(true)
        setViewImage(img)
    }

    const handleAction = async (status, rejectionMessage) => {
        try {
            // Convert "rejected" to "declined" before sending
            const normalizedStatus = status === "rejected" ? "declined" : status;

            // Build request payload dynamically
            const payload = { status: normalizedStatus };
            if (rejectionMessage) {
                payload.rejectionReason = rejectionMessage;
            }

            const response = await api.put({
                url: `${ENDPOINTS.GETORDERLISTS.PUT}/${selectedId}`,
                data: payload
            });

            if (response && normalizedStatus) {
                handleOpen();
                setIsActivated(normalizedStatus === "approved");
                showToast({ isError: false, message: response?.status });
                getOrderListData()
                navigate('/ordersList')
            }

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <main className='md:py-6 py-3 bg-darkblues md:p-6 p-3 rounded-lg'>

                <div className=' border-b border-b-[#F4F4F47D] flex items-center md:gap-6 gap-3 md:pb-4 pb-2'>
                    <button onClick={() => { setSelectedModal(null) }} className="heading4 font-inter text-whiteSmoke font-medium cursor-pointer ">&larr;</button>
                    <p className='heading4 font-semibold font-rubik text-frenchGray'>Payment Approval</p>
                </div>

                <div>

                    <div>
                        <img
                            src={paymentDetails?.user?.image ? `${imgpath}${paymentDetails?.user?.image}` : IMAGES.PAYMENT}
                            alt={IMAGES.PAYMENT}
                            className='w-[122px] h-[122px] md:w-[150px] md:h-[150px] mx-auto md:mt-6 mt-2 object-contain border rounded-full'
                        />
                    </div>

                    <div className='xl:w-[50%] lg:w-[80%] mx-auto  md:p-6 p-3 md:mt-6 mt-2'>
                        <p className='flex items-center justify-between mb-4'>
                            <span className='text-frenchGray text2 font-doSis font-normal'>Product ID</span>
                            <span className='text-lightGray text2 font-doSis font-normal'># {paymentDetails?.id}</span>
                        </p>
                        <p className='flex items-center justify-between mb-4'>
                            <span className='text-frenchGray text2 font-doSis font-normal'>Amount</span>
                            <span className='text-lightGray text2 font-openSans font-semibold'>{paymentDetails?.amount} $</span>
                        </p>
                        <div className='flex items-center justify-between mb-4'>
                            <span className='text-frenchGray text2 font-doSis font-normal'>Customer Name</span>
                            <p className='flex items-center gap-2'>
                                <span className='text-lightGray text2 font-doSis font-normal'>{concateName(paymentDetails?.user?.first_name, paymentDetails?.user?.last_name)}</span>
                                <img
                                    src={IMAGES.APROVEDICON}
                                    alt={IMAGES.APROVEDICON}
                                    className={`w-4 h-4 ${paymentDetails?.status === "pending" || paymentDetails?.status === "declined" ? "grayscale" : ""} `}
                                />
                            </p>
                        </div>

                        <p className='text-lightGray text2 font-medium font-doSis border-b border-b-[#F4F4F47D] pb-1'>
                            Terms & Conditions
                        </p>

                        <div className='md:mt-6 mt-3'>
                            <p className='text-lightGray font-doSis'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                        </div>
                    </div>

                    <div className='w-full md:mt-6 mt-3'>
                        <Button
                            onPress={() => { handelPreview(paymentDetails?.image) }}
                            btnname={`View Upload`}
                            image={IMAGES.ARROWBOTTOMICON}
                            imageStyle={`-rotate-90 w-6 h-6`}
                            imagediv={`flex items-center justify-center  border border-[#F4F4F47D] xl:w-[10%] lg:w-[20%] mx-auto md:h-[50px] h-[40px] rounded-lg cursor-pointer`}
                            btnStyle={`w-full text-lightGray text2 font-inter font-medium font-doSis`}
                            divstyle={`w-full`}
                        />
                    </div>

                    <div>
                        <p className='heading4 font-semibold font-rubik text-frenchGray text-center md:mt-3 mt-1'>Please Make your decision</p>
                    </div>

                    <div className='md:mt-6 mt-2 flex md:gap-4 gap-2 items-center justify-between md:w-[30%] w-[full] mx-auto'>
                        <Button
                            onPress={() => {
                                handleOpen();
                                setIsActivated(false);
                            }}
                            handeleAction={handleAction}
                            btnname="Reject"
                            btnStyle="cursor-pointer text-lightGray bg-jasper md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik"
                            divstyle="w-full"
                        />
                        <Button
                            onPress={() => handleAction("approved")}
                            btnname="Approve"
                            btnStyle="cursor-pointer bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik"
                            divstyle="w-full"
                        />
                    </div>


                </div>

                <ImagePreviewModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    imageSrc={viewImage}
                />

                {
                    isOpen && (
                        <Modal
                            isOpen={isOpen}
                            setIsOpen={setIsOpen}
                            aproved={isActivated}
                            handeleAction={handleAction}
                        />


                    )
                }

            </main>
        </>
    )
}

export default PaymentApproval