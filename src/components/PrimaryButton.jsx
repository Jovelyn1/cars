//creating and nesting components

import React from 'react';

const VARIANT_CLASSES = {
    primary: "bg-gradient-to-r from-emerald-700 to-lime-600 text-white hover:from-emerald-800 hover:to-lime-700 shadow-lg shadow-emerald-200 hover:shadow-emerald-300",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 border-2 border-gray-200",
    outline: "bg-transparent border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-50",
};

const PrimaryButton = ({
    label,
    onClick,
    type = "button",
    variant = "primary",
    style,
    className = "",
}) => {
    const chosen = style || variant;
    const variantClass = VARIANT_CLASSES[chosen] || VARIANT_CLASSES.primary;

        return (
            <button
                type={type}
                onClick={onClick}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${variantClass} ${className}`}
            >
                {label}
            </button>
        );
};

export default PrimaryButton;