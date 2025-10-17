import React, { useState } from 'react';
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';

// Dummy data for different views
const graphData = {
    WEEKLY: [
        { name: 'Mon', sales: 20 },
        { name: 'Tue', sales: 30 },
        { name: 'Wed', sales: 50 },
        { name: 'Thu', sales: 40 },
        { name: 'Fri', sales: 70 },
        { name: 'Sat', sales: 60 },
        { name: 'Sun', sales: 90 },
    ],
    MONTHLY: [
        { name: 'JUL', sales: 50 },
        { name: 'AUG', sales: 50 },
        { name: 'SEP', sales: 55 },
        { name: 'OCT', sales: 90 },
        { name: 'NOV', sales: 70 },
        { name: 'DEC', sales: 380 },
    ],
    YEARLY: [
        { name: '2020', sales: 100 },
        { name: '2021', sales: 200 },
        { name: '2022', sales: 300 },
        { name: '2023', sales: 250 },
        { name: '2024', sales: 400 },
    ],
};

const SaleGraph = () => {
    const [selectedTab, setSelectedTab] = useState("MONTHLY");

    return (
        <div className="bg-[#2a2f40] p-6 rounded-xl text-white w-full md:mt-10 mt-4">
            <div className="flex items-center xl:flex-row flex-col xl:gap-0 gap-4 justify-between mb-4">
                <h2 className="heading4 font-rubik font-semibold">Sale Graph</h2>
                <div className="flex space-x-2">
                    {["WEEKLY", "MONTHLY", "YEARLY"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setSelectedTab(tab)}
                            className={`px-3 py-1 text2 font-medium font-inter rounded-md border transition cursor-pointer ${selectedTab === tab
                                ? "bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor font-medium font-inter text1 border-yellow-400"
                                : "bg-transparent text-white border-white"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <ResponsiveContainer width="100%" height={350}>
                <LineChart data={graphData[selectedTab]}>
                    <CartesianGrid stroke="#444" />
                    <XAxis dataKey="name" stroke="#ccc" />
                    <YAxis stroke="#ccc" tickFormatter={(v) => `₹${v}`} />
                    <Tooltip contentStyle={{ backgroundColor: "#2E384D", border: "none" }} />
                    <Line
                        type="monotone"
                        dataKey="sales"
                        stroke="#facc15"
                        strokeWidth={3}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SaleGraph;
