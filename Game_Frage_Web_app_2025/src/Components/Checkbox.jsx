import React from "react";

const Checkbox = ({ label = "Default Label", color = "blue", checked = false, onChange }) => {
    return (
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                className="hidden"
            />
            <span
                className={`w-5 h-5 flex items-center justify-center rounded border-2 border-${color}-500`}
                style={{
                    backgroundColor: checked ? color : "transparent",
                    borderColor: color,
                }}
            >
                {checked && (
                    <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                    >
                        <path d="M5 13l4 4L19 7" />
                    </svg>
                )}
            </span>
            <span className="text1 font-semibold font-openSans text-lightGray">{label}</span>
        </label>
    );
};

export default Checkbox;
