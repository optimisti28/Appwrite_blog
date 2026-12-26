// File: src/components/Select.jsx
import React, { useId } from "react";

function Select({ options, label, className = "", ...props }, ref) {
    const id = useId();   // unique name, links label and dropdown

    return (
        <div className="w-full">
            {label && <label htmlFor={id}>{label}</label>}
            <select
                {...props}
                id={id}
                ref={ref}
                className={`px-3 py-2 rounded-lg bg-white text-black w-full ${className}`}
            >
                {/* ?. avoids a crash if no options are given */}
                {options?.map((option) => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
        </div>
    );
}

// lets the form reach the real <select>
export default React.forwardRef(Select);
