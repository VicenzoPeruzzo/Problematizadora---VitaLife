import React from "react";
export function Calendar({ selected, onSelect, locale, disabled, className }) {
  const value = selected ? new Date(selected).toISOString().split("T")[0] : "";
  return (
    <input
      type="date"
      value={value}
      className={className || "border rounded p-2"}
      onChange={(e) => {
        const d = e.target.value ? new Date(e.target.value) : null;
        onSelect && onSelect(d);
      }}
    />
  );
}
