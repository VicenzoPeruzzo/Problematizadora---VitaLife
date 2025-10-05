import React, { createContext, useContext } from "react";
const SelectContext = createContext({ value: null, onValueChange: () => {} });

export function Select({ value, onValueChange, children }) {
  return (
    <SelectContext.Provider value={{ value, onValueChange }}>
      <div>{children}</div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

export function SelectValue({ placeholder }) {
  const ctx = useContext(SelectContext);
  if (!ctx.value) return <span>{placeholder}</span>;
  return <span>{ctx.value}</span>;
}

export function SelectContent({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

export function SelectItem({ value, children }) {
  const ctx = useContext(SelectContext);
  return <div onClick={() => ctx.onValueChange && ctx.onValueChange(value)} className="py-2 cursor-pointer">{children}</div>;
}
