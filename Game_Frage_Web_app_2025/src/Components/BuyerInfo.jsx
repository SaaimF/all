import React, { useEffect, useState } from 'react';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { customer_data } from '../Utils/DummyData';
import { Link, useNavigate } from 'react-router-dom';
import { IMAGES } from '../Utils/images';
import api from '../api/AxiosInterceptor';
import ENDPOINTS from '../Utils/Endpoints';
import { concateName, formatDateTime } from '../Utils/generalfunctions';
import Modal from './Modal';
import { showToast } from './ShowToast';

const BuyerInfo = () => {
    const pageTitle = localStorage.getItem("userInfoTitle");
    const getUserID = localStorage.getItem("id")
    const navigate = useNavigate();
    const id = JSON.parse(getUserID)
    const [buyerInfo, setBuyerInfo] = useState(null)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showStatusPopup, setShowStatusPopup] = useState(false)
    const imgpath = import.meta.env.VITE_APP_BASE_URL;

    const getUserInformation = async () => {
        try {
            const response = await api.get({ url: `${ENDPOINTS.GETBUYERINFO.GET}/${id}` })
            setBuyerInfo(response)
        } catch (error) {
            console.log(error.message);

        }
    }

    useEffect(() => {
        getUserInformation()
    }, [])

    const handleDeleteClick = () => {
        setShowDeleteModal(true)
    }

    const handleDeleteConfirm = async () => {
        try {
            const response = await api.delete({ url: `${ENDPOINTS.DELETEBUYERINFO.DELETE}/${id}` })
            // console.log(response);
            showToast({ isError: false, message: response?.message })
            setShowDeleteModal(false)
            navigate('/buyersList')
        } catch (error) {
            showToast({ isError: true, message: error.message })
            console.log(error.message);
        }
    }

    const handelUpdateStatus = async (e) => {
        try {
            const response = await api.put({
                url: `${ENDPOINTS.USERUPDATE.PUT}`, data: {
                    userId: id,
                    status: e?.target?.textContent?.toLowerCase()
                }
            })
            // console.log(response);
            showToast({ isError: false, message: response?.message })
            setShowStatusPopup(false)
        } catch (error) {
            showToast({ isError: true, message: error.message })
            console.log(error.message);
        }

    }


    const handleDeleteCancel = () => {
        setShowDeleteModal(false)
    }


    return (
        <div className=" text-[lightGray]">
            <Link to={-1}> <button className="text2 font-inter font-medium cursor-pointer ">&larr; Back </button></Link>

            <h2 className="heading3 text-[#9E9CA2] font-inter font-semibold md:py-4 py-2">{pageTitle}</h2>

            <div className="grid grid-rows-3 gap-2 md:grid-cols-3 md:gap-6">
                {/* Customer Card */}
                <div className="bg-darkblues p-6 rounded-xl md:col-span-2">
                    <div className="flex items-center md:flex-row flex-col gap-4">
                        <div className="">
                            <img
                                src={`${imgpath}${buyerInfo?.user?.profile_image}`}
                                alt={IMAGES.AVATAR}
                                className='md:w-16 w-8 md:h-16 h-8 border object-contain rounded-full'
                            />
                        </div>
                        <div>
                            <h3 className="text1 font-inter font-semibold">{concateName(buyerInfo?.user?.first_name, buyerInfo?.user?.last_name)}</h3>
                            <p className="text2 font-inter font-normal">{buyerInfo?.user?.location ? buyerInfo?.user?.location : customer_data.location}</p>
                            <p className="text2 font-inter font-normal">{buyerInfo?.payments?.length} Orders</p>
                            <p className="text2 font-inter font-normal">Customer for {customer_data.years} years</p>
                        </div>
                        <div className="md:ml-auto flex text-yellow">
                            {[...Array(1)].map((_, i) => (
                                <FaStar key={i} />
                            ))}
                            <FaStarHalfAlt />
                        </div>
                    </div>

                    <hr className="md:my-4 my-2 border-[#F3F3F3]" />

                    <div>
                        <h4 className="text1 font-semibold font-inter md:mb-3 mb-1 ">Customer Notes</h4>
                        <span className='text2 font-inter font-normal'>Notes</span>
                        <textarea
                            placeholder="Add notes about customer"
                            className="w-full text-[#F3F3F3] text1 font-inter border  p-3 rounded-md placeholder:text-[#F3F3F3]"
                            rows={1}
                        />
                    </div>
                </div>

                {/* Overview Section */}
                <div className="bg-darkblues md:p-6 p-2 rounded-xl relative ">
                    <div className="flex justify-between mb-4">
                        <h4 className="text1 font-semibold font-inter">Overview</h4>
                        <button onClick={() => { setShowStatusPopup((prev) => !prev) }} className="text-Blue cursor-pointer text1 font-inter">Edit</button>
                    </div>



                    {showStatusPopup && (
                        <div className="absolute z-50 right-2 top-12 bg-[#1f2937] border border-gray-700 rounded-md p-3 shadow-lg w-44">
                            <p className="text1 font-inter mb-2">Change Status</p>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={(e) => handelUpdateStatus(e)}
                                    className="px-3 py-1 rounded bg-green-600 text-white text-sm cursor-pointer"
                                >
                                    Active
                                </button>
                                <button
                                    onClick={(e) => handelUpdateStatus(e)}
                                    className="px-3 py-1 rounded bg-red-600 text-white text-sm cursor-pointer"
                                >
                                    Blocked
                                </button>
                            </div>
                        </div>
                    )}









                    <p className="text2 font-inter ">Address</p>
                    <p className="text2 font-inter ">{buyerInfo?.user?.address ? buyerInfo?.user?.address : "-"}</p>
                    <p className="text2 font-inter ">Email Address</p>
                    <p className="text2 font-inter ">{buyerInfo?.user?.email ? buyerInfo?.user?.email : "-"}</p>
                    <p className="text2 font-inter ">Phone</p>
                    <p className="text2 font-inter ">{buyerInfo?.user?.phone ? buyerInfo?.user?.phone : "-"}</p>
                    <div className='h-0.5 bg-[#898989] md:mt-2 mt-1' />
                    <button
                        onClick={handleDeleteClick}
                        className="text-red-500 text-sm mt-4 hover:text-red-400 cursor-pointer"
                    >
                        Delete Customer
                    </button>
                </div>

                {/* Orders Section */}
                <div className="bg-darkblues md:p-6 p-3 rounded-xl md:col-span-2 w-full overflow-hidden">
                    <h4 className="text1 font-inter font-semibold">Customer Orders</h4>
                    <div className="h-0.5 bg-[#898989] md:mt-2 mt-1" />

                    {/* Responsive Scroll Container */}
                    <div className="w-full overflow-x-auto mt-3">
                        {/* Set min-width to avoid column squishing */}
                        <table className="md:min-w-[600px] w-full">
                            <thead>
                                <tr className="text-left text2">
                                    <th className="py-3 px-2 whitespace-nowrap">Order</th>
                                    <th className="py-3 px-2 whitespace-nowrap">Date</th>
                                    <th className="py-3 px-2 whitespace-nowrap">Order Status</th>
                                    <th className="py-3 px-2 whitespace-nowrap">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {buyerInfo?.payments?.length > 0 ? (
                                    buyerInfo.payments.map((order, i) => (
                                        <tr
                                            key={i}
                                            className="border-t text2 font-inter border-gray-700 text-left"
                                        >
                                            <td className="py-3 px-2 whitespace-nowrap"># {order.id}</td>
                                            <td className="py-3 px-2 whitespace-nowrap">
                                                {formatDateTime(order?.createdAt)}
                                            </td>
                                            <td className="py-3 px-2 whitespace-nowrap">
                                                <span
                                                    className={`px-3 py-1 rounded-md text-xs font-semibold ${order.status === "pending" ||
                                                        order.status === "dispute" ||
                                                        order.status === "declined"
                                                        ? "bg-gray-500 text-white"
                                                        : order.status === "approved"
                                                            ? "bg-gradient-to-r to-yellow via-goldenrod from-yellow text-darkblues"
                                                            : ""
                                                        }`}
                                                >
                                                    {order?.status?.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="py-3 px-2 whitespace-nowrap">{order?.amount}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="text-center py-6 text-gray-400 font-medium"
                                        >
                                            No orders found for this user.
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>
                </div>


                {/* KYC Status */}
                <div className="bg-darkblues p-6 rounded-xl h-fit">
                    <h4 className="font-semibold mb-2">KYC Status</h4>
                    <div
                        className={`flex items-center gap-2 ${buyerInfo?.kyc?.status === "pending"
                            ? "text-yellow-500"
                            : buyerInfo?.kyc?.status === "approved"
                                ? "text-green-500"
                                : "text-red-500"
                            }`}
                    >
                        <span
                            className={`w-2 h-2 rounded-full ${buyerInfo?.kyc?.status === "pending"
                                ? "bg-yellow-500"
                                : buyerInfo?.kyc?.status === "approved"
                                    ? "bg-green-500"
                                    : "bg-red-500"
                                }`}
                        ></span>

                        <span className="text-sm">{buyerInfo?.kyc?.status}</span>

                        {buyerInfo?.kyc?.status === "rejected" && (
                            <span>{buyerInfo?.kyc?.rejectionReason}</span>
                        )}
                    </div>

                    <Link key={'/kyc/pendingAprovals'}>
                        <button className="mt-4 cursor-pointer bg-gradient-to-r to-yellow via-goldenrod from-yellow text-black px-4 py-2 rounded-md text-sm font-medium">
                            View details
                        </button>
                    </Link>
                </div>
            </div >

            {/* Delete Confirmation Modal */}
            {
                showDeleteModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="relative p-4 w-full max-w-md max-h-full">
                            <div className="relative bg-darkblues rounded-lg shadow-lg">
                                {/* Header */}
                                <button
                                    onClick={handleDeleteCancel}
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
                                </button>

                                <div className="p-4 md:p-5">
                                    <h3 className="heading2 font-dmSans text-lightGray font-semibold text-center md:mb-6 mb-3">
                                        Confirm Delete
                                    </h3>
                                    <p className="text-center text-lightGray mb-6">
                                        Are you sure you want to delete this customer? This action cannot be undone.
                                    </p>

                                    {/* Footer */}
                                    <div className="flex items-center justify-center gap-4">
                                        <button
                                            onClick={handleDeleteCancel}
                                            className="px-6 py-2 border border-gray-500 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleDeleteConfirm}
                                            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                                        >
                                            Confirm
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    );
};

export default BuyerInfo;
