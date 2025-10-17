import React from "react";

const Table = ({ data }) => {
    return (
        <div className="md:mt-10 mt-4 bg-darkblues rounded-2xl md:mb-20 mb-10" >
            <div className="py-6 px-4 heading4 font-semibold font-rubik text-lightGray">
                Recent Orders
            </div>
            <table className="text1  w-full text-[#E0E0E0CC] rounded-lg font-rubik">
                <thead className="">
                    <tr>
                        <th className="px-4 py-2 text-left">Product</th>
                        <th className="px-4 py-2 text-left">Order ID</th>
                        <th className="px-4 py-2 text-left">Date</th>
                        <th className="px-4 py-2 text-left">Customer Name</th>
                        <th className="px-4 py-2 text-left">Status</th>
                        <th className="px-4 py-2 text-left">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((order, index) => (
                        <tr key={index} className="py-4 text2 font-semibold font-openSans">
                            <td className="px-4 py-4">Lorem Ipsum</td>
                            <td className="px-4 py-4">{order.id}</td>
                            <td className="px-4 py-4">{order.date}</td>
                            <td className="px-4 py-4">{order.customer}</td>
                            <td
                                className={`flex items-center gap-2 py-4 `}
                            >
                                <span className={`${order.status === "Delivered"
                                    ? "bg-gradient-to-r from-yellow via-goldenrod to-yellow  p-1 rounded-full"
                                    : "bg-lightRed p-1 rounded-full"
                                    } `}></span>
                                <span>{order.status}</span>
                            </td>
                            <td className="px-4 py-2">{order.amount}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
