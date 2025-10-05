import React from "react";
export function Button({ children, className = "", variant = "solid", size = "md", ...props }) {
  const base = "inline-flex items-center justify-center font-semibold rounded-lg transition focus:outline-none";
  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };
  const variants = {
    solid: "bg-green-600 text-white hover:bg-green-700",
    outline: "bg-transparent border border-gray-200 text-gray-700 hover:bg-gray-50"
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
