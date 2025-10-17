import React, { useState } from "react";
import { purchases } from "../Utils/DummyData";
import { IMAGES } from "../Utils/images";
import { format } from "date-fns";
import { concateName, formatDate } from "../Utils/generalfunctions";

const statusColors = {
    approved: "bg-Vibrant",
    pending: "bg-Moderate",
    declined: "bg-lightRed",
    dispute: "bg-red-600",
    completed: "bg-orange-300",
};

const PurchaseTable = ({ activeTab, setSelectedModal, orderList = [purchases], setSelectedId, setSelectedDisputeId }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const imgpath = import.meta.env.VITE_APP_BASE_URL;
    const statusMap = {
        All: null,           // Show all
        Pending: "pending",
        Disputed: "dispute",
        Completed: "approved",
        Declined: "declined"
    };

    const filteredData =
        activeTab === "All"
            ? orderList
            : orderList.filter((item) => item.status === statusMap[activeTab]);

    const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    const handleRowClick = (item) => {
        setSelectedModal(item.status);
        setSelectedId(item.id);
        setSelectedDisputeId(item?.dispute?.id);
    }


    return (
        <div className=" bg-darkblues text-white rounded-md w-full">
            {/* Responsive Scrollable Table */}
            <div className="overflow-x-auto">
                <p className=" ml-20 mt-4 heading4 text-frenchGray font-semibold font-rubik md:mb-4 mb-2 ">Recent Purchases</p>
                <table className="min-w-[800px] w-full text-left text-sm">
                    <thead className="border-b border-#F4F4F47D border-t border-#F4F4F47D ">
                        <tr className="text-center">
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Product</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Order ID</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Date</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Customer Name</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Status</th>
                            <th className="py-6 px-2 text1 font-semibold font-rubik text-[#FFFFFFFA]">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.map((item, index) => (
                            <tr onClick={() => handleRowClick(item)} key={index} className=" cursor-pointer border-b border-#F4F4F47D text-center">
                                <td className="py-2 px-2  text2 font-semibold font-openSans text-frenchGray ">{item?.post?.title ? item?.post?.title : "-"}</td>
                                <td className="py-2 px-2  text2 font-semibold font-openSans text-frenchGray ">{item?.id ? `#${item?.id}` : "-"}</td>
                                <td className="py-2 px-2  text2 font-semibold font-openSans text-frenchGray ">{item?.createdAt ? formatDate(item?.createdAt) : "-"}</td>
                                <td className="py-2 px-2  text2 font-semibold font-openSans text-frenchGray ">
                                    <div className="flex items-center justify-center gap-2 py-2">
                                        <img
                                            src={item?.user?.image ? `${imgpath}${item?.user?.image}` : IMAGES.KAVIN}
                                            alt="avatar"
                                            className="w-8 h-8 rounded-full object-cover border"
                                        />
                                        <span className=" text2 font-semibold font-openSans text-frenchGray ">{concateName(item?.user?.first_name, item?.user?.last_name)}</span>
                                    </div>
                                </td>

                                <div className="flex items-center justify-center">
                                    <td className="md:mt-3 mt-5 px-2 w-[100px] text2 font-semibold font-openSans text-frenchGray">
                                        <div className={`inline-flex items-center justify-center gap-2  px-2 py-1 rounded-full`}>

                                            <span
                                                className={`w-2 h-2 rounded-full ${statusColors[item.status]}`}
                                            />


                                            <span>{item.status?.toUpperCase()}</span>
                                        </div>

                                    </td>
                                </div>

                                <td className="px-2 text2 font-semibold font-openSans text-frenchGray ">$ {item.amount}</td>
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

export default PurchaseTable;
