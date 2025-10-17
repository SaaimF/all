import React, { useEffect, useState } from "react";
import { purchases } from "../Utils/DummyData";
import { IMAGES } from "../Utils/images";
import { useNavigate } from "react-router-dom";
import api from "../api/AxiosInterceptor";
import ENDPOINTS from "../Utils/Endpoints"
import { concateName, formatDateTime } from "../Utils/generalfunctions";

const statusColors = {
    approved: "bg-Vibrant",
    pending: "bg-Moderate",
    rejected: "bg-lightRed",

};

const SallerTable = ({ activeTab, setSelectedModal, tableName, userInfoTitle, params }) => {


    const [buyer, setBuyer] = useState([null])

    const getBuyer = async () => {
        try {
            const response = await api.get({ url: `${ENDPOINTS.GETBUYER.GET}?role=${params}` });
            setBuyer(response?.users)
        } catch (error) {
            console.log(error.message);

        }
    }

    useEffect(() => {
        getBuyer()
    }, [])


    const navigate = useNavigate()
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const statusMap = {
        All: null,           // Show all
        Pending: "pending",
        Disputed: "dispute",
        Completed: "approved",
        Declined: "declined"
    };

    const filteredData =
        activeTab === "All"
            ? buyer
            : buyer.filter((item) => item.status === statusMap[activeTab]);

    const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    const handleRowClick = (item) => {
        // setSelectedModal(item);
        localStorage.setItem("userInfoTitle", userInfoTitle)
        localStorage.setItem("id", item?.id)
        navigate(`/userInfo`)
    }

    return (
        <div className=" bg-darkblues text-white rounded-md w-full">
            {/* Responsive Scrollable Table */}
            <div className="overflow-x-auto">
                <p className=" ml-20 mt-4 heading4 text-frenchGray font-semibold font-rubik md:mb-4 mb-2 ">{tableName}</p>
                <table className="min-w-[800px] w-full text-left text-sm">
                    <thead className="border-b border-#F4F4F47D border-t border-#F4F4F47D ">
                        <tr className="text-center">
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Customer  Name</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Email</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Join Date</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">KYC Status</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Total Orders</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.map((item, index) => (
                            <tr onClick={() => { handleRowClick(item) }} key={index} className=" cursor-pointer border-b border-#F4F4F47D text-center">
                                <td className="py-2 px-2  text2 font-semibold font-openSans text-frenchGray ">
                                    <div className="flex items-center justify-center gap-2 py-2">
                                        <img
                                            src={item?.profile_image?item?.profile_image:IMAGES.KAVIN}
                                            alt="avatar"
                                            className="w-8 h-8 rounded-full object-cover"
                                        />
                                        <span className=" text2 font-semibold font-openSans text-frenchGray ">{concateName(item?.first_name, item?.last_name)}</span>
                                    </div>
                                </td>
                                <td className="py-2 px-2  text2 font-semibold font-openSans text-frenchGray ">{item?.email ? item?.email : "-"}</td>
                                <td className="py-2 px-2  text2 font-semibold font-openSans text-frenchGray ">{item?.createdAt?formatDateTime(item?.createdAt):"-"}</td>
                                <div className="flex items-center justify-center">
                                    <td className="py-2 px-2 w-[100px] text2 font-semibold font-openSans text-frenchGray">
                                        <div className={`inline-flex items-center justify-center gap-2  px-2 py-1 rounded-full`}>

                                            <span className={`w-2 h-2 rounded-full ${statusColors[item?.kyc?.status]}`} />

                                            <span>{item?.kyc?.status ? item?.kyc?.status : "-"}</span>
                                        </div>

                                    </td>
                                </div>
                                <td className="px-2 text2 font-semibold font-openSans text-frenchGray ">{item?.orders ? item?.orders : "0"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 mt-6 pb-4">
                <button
                    onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-50"
                >
                    ←
                </button>

                <div className="flex gap-2 flex-wrap">
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`w-8 h-8 flex items-center justify-center rounded-lg font-medium ${currentPage === i + 1
                                ? "bg-gradient-to-r from-yellow via-goldenrod to-yellow text-black"
                                : "bg-gray-700 hover:bg-gray-600"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-50"
                >
                    →
                </button>
            </div>
        </div>
    );
};

export default SallerTable;
