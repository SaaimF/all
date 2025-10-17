import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IMAGES } from "../Utils/images";

const ProfileDropdown = ({ userName = "ADMIN" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate()
    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleLogout = () => {
        setIsOpen(false);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    };

    const handleProfile = () => {
        navigate("/profile")
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={toggleDropdown}
                className="flex items-center justify-center flex-row-reverse md:gap-2 gap-1 md:w-[100px] md:px-4 px-2 md:h-[40px] h-[30px] border text-1 border-whiteColor rounded-md  hover:bg-opacity-10 transition-all duration-200"
            >
                <p className="text-whiteColor text2 font-rubik font-semibold uppercase">
                    {userName}
                </p>
                <img
                    src={IMAGES.ARROWBOTTOMICON}
                    alt="dropdown"
                    className={`md:w-[20px] w-[12px] object-contain transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                        }`}
                />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                    <button
                        onClick={handleProfile}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:border-b-2 border-Moderate cursor-pointer transition-all duration-200"
                    >
                        Profile
                    </button>
                    <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:border-t-2 border-Moderate cursor-pointer transition-all duration-200"
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProfileDropdown; 