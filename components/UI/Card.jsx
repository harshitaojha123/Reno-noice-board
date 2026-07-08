import React from "react";

export default function Card({
  children,
  className = "",
  hover = true,
  padding = "p-6",
}) {
  return (
    <div
      className={`
        bg-white
        border
        border-slate-200
        rounded-2xl
        ${padding}
        transition-all
        duration-300
        ${
          hover
            ? "hover:-translate-y-1 hover:shadow-xl hover:border-blue-200"
            : "shadow-sm"
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}