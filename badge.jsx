import React from "react";
export function Badge({ children, className = "", variant = "default", ...props }) {
  return <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${className}`} {...props}>{children}</span>;
}
