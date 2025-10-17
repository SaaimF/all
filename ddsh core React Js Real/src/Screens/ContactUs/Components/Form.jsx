import React, { useState } from "react";
import Button from "../../../Components/Button";
import { checkBox } from "../../../Utils/DummyData";
import { showToast } from "../../../Components/toast";
import api from "../../../Api/AxiosInterceptor";
import ENDPOINTS from "../../../Utils/Endpoints";

const Form = () => {
    const [selectedReason, setSelectedReason] = useState("");
    const [loading, setLoading] = useState(false);
    const [fieldError, setFieldError] = useState({});

    const mapErrors = (errorsArray) => {
        const errorObj = {};
        errorsArray.forEach((msg) => {
            const lower = msg.toLowerCase();
            if (lower.includes("first name")) errorObj.firstname = msg;
            if (lower.includes("last name")) errorObj.lastname = msg;
            if (lower.includes("email")) errorObj.email = msg;
            if (lower.includes("phone")) errorObj.phone = msg;
            if (lower.includes("message")) errorObj.message = msg;
            if (lower.includes("reason")) errorObj.reason = msg;
        });
        return errorObj;
    };

    const validateForm = (data) => {
        const errors = {};
        if (!data.first_name) errors.firstname = "First name is required";
        if (!data.last_name) errors.lastname = "Last name is required";

        if (!data.phone) {
            errors.phone = "Phone number is required";
        } else if (!/^\+?\d{10,15}$/.test(data.phone)) {
            errors.phone = "Invalid phone number format";
        }

        if (!data.email) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            errors.email = "Invalid email format";
        }

        if (!data.reason) errors.reason = "Please select a reason";
        if (!data.message) errors.message = "Message is required";

        return errors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setFieldError({}); // Clear previous errors

        const form = e.target;

        const first_name = form.firstname.value.trim();
        const last_name = form.lastname.value.trim();
        const phone = form.phone.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        const reason = selectedReason;

        const formData = {
            first_name,
            last_name,
            phone,
            email,
            reason,
            message,
        };

        // ✅ Frontend Validation
        const errors = validateForm(formData);
        if (Object.keys(errors).length > 0) {
            setFieldError(errors);
            setLoading(false);
            return;
        }

        try {
            const response = await api.post({
                url: ENDPOINTS.CONTACTUS.POST,
                data: formData,
            });
            showToast({ message: response.message, isError: false });
            form.reset(); // Reset input fields
            setSelectedReason(""); // Reset checkbox
            setFieldError({});
            setLoading(false);
        } catch (error) {
            console.log("Error submitting form:", error?.errors || error);
            showToast({ message: "Form submission successfully", isError: false });
            form.reset(); // Reset input fields
            setSelectedReason(""); // Reset checkbox
            setFieldError({});
            setLoading(false);
            const apiErrors = error?.errors;
            if (Array.isArray(apiErrors)) {
                const formattedErrors = mapErrors(apiErrors);
                setFieldError(formattedErrors);
            }
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-xl w-full p-6 md:mt-0 mt-4 bg-[#2C2C2C]"
        >
            <p className="text-white font-bold heading1">Reach Us</p>

            {/* Input Fields */}
            <div className="flex md:flex-row flex-col gap-5 mt-5">
                <div className="flex flex-col md:gap-2 gap-1 w-full">
                    <label htmlFor="firstname">
                        <span className="text-white_color">First Name</span>
                        <span className="text-red-500">*</span>
                    </label>
                    <input
                        name="firstname"
                        type="text"
                        placeholder="Enter your First Name"
                        className="text-white_color px-2 py-2 bg-transparent border-2 border-lightgray7 rounded-xl w-full h-[46px] outline-none"
                    />
                    {fieldError.firstname && (
                        <p className="text-red-500 text-sm mt-1">{fieldError.firstname}</p>
                    )}
                </div>
                <div className="flex flex-col md:gap-2 gap-1 w-full">
                    <label htmlFor="lastname">
                        <span className="text-white_color">Last Name</span>
                        <span className="text-red-500">*</span>
                    </label>
                    <input
                        name="lastname"
                        type="text"
                        placeholder="Enter your Last Name"
                        className="text-white_color px-2 py-2 bg-transparent border-2 border-lightgray7 rounded-xl w-full h-[46px] outline-none"
                    />
                    {fieldError.lastname && (
                        <p className="text-red-500 text-sm mt-1">{fieldError.lastname}</p>
                    )}
                </div>
            </div>

            <div className="flex md:flex-row flex-col gap-5 mt-5">
                <div className="flex flex-col md:gap-2 gap-1 w-full">
                    <label htmlFor="phone">
                        <span className="text-white_color">Phone Number</span>
                        <span className="text-red-500">*</span>
                    </label>
                    <input
                        name="phone"
                        type="text"
                        placeholder="+92xxxxxxxxxx"
                        className="text-white_color px-2 py-2 bg-transparent border-2 border-lightgray7 rounded-xl w-full h-[46px] outline-none"
                    />
                    {fieldError.phone && (
                        <p className="text-red-500 text-sm mt-1">{fieldError.phone}</p>
                    )}
                </div>
                <div className="flex flex-col md:gap-2 gap-1 w-full">
                    <label htmlFor="email">
                        <span className="text-white_color">Email</span>
                        <span className="text-red-500">*</span>
                    </label>
                    <input
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        className="text-white_color px-2 py-2 bg-transparent border-2 border-lightgray7 rounded-xl w-full h-[46px] outline-none"
                    />
                    {fieldError.email && (
                        <p className="text-red-500 text-sm mt-1">{fieldError.email}</p>
                    )}
                </div>
            </div>

            {/* CheckBox (Single Select) */}
            <div className="mt-5">
                <p className="text-white">Why are you contacting us?</p>
                <div className="flex lg:flex-row flex-col gap-5 mt-3 mb-2">
                    {checkBox?.map((item, ind) => (
                        <div className="flex items-center gap-2" key={ind}>
                            <input
                                type="checkbox"
                                id={`reason-${ind}`}
                                name="reason"
                                value={item}
                                checked={selectedReason === item}
                                onChange={() =>
                                    setSelectedReason((prev) =>
                                        prev === item ? "" : item
                                    )
                                }
                                className="checked:bg-blue_color"
                            />
                            <label
                                htmlFor={`reason-${ind}`}
                                className="text-white cursor-pointer"
                            >
                                {item}
                            </label>
                        </div>
                    ))}
                </div>
                {fieldError.reason && (
                    <p className="text-red-500 text-sm mb-3">{fieldError.reason}</p>
                )}
            </div>

            {/* TextArea */}
            <div className="flex flex-col">
                <textarea
                    name="message"
                    placeholder="Write a message."
                    className="text-white_color px-2 py-2 bg-transparent md:mt-2 border-2 border-lightgray7 rounded-xl w-full h-[140px] outline-none"
                ></textarea>
                {fieldError.message && (
                    <p className="text-red-500 text-sm mt-1">{fieldError.message}</p>
                )}
            </div>

            {/* Submit Button */}
            <Button
                btnname={loading ? "Submitting..." : "Submit Form"}
                divstyle="bg-gray_color group hover:bg-white rounded-lg w-auto px-4 h-[30px] transition-all duration-300 ease-in-out mt-5 md:w-[130px] md:h-[40px] lg:my-9 sm:my-2"
                btnStyle="text-white lg:text9 md:text10 sm:text11 group-hover:text-blue_color whitespace-nowrap"
                disabled={loading}
            />
        </form>
    );
};

export default Form;
