import React, { forwardRef } from "react";

export type SelectOption = {
  label: string;
  value: any;
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

const CustomSelect = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label className="text-sm font-medium text-gray-700 ">{label}</label>
        )}

        <select
          ref={ref}
          className={`px-3 py-3 rounded-md border text-sm outline-none transition mt-1
            ${
              error
                ? "border-red-500 focus:ring-1 focus:ring-red-500"
                : "border-gray-300 focus:ring-1 focus:ring-black"
            }
            ${className}
          `}
          {...props}
        >
          <option value="">{label}</option>

          {options?.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {error && <span className="text-xs text-red-500">{error}</span>}
      </div>
    );
  },
);

CustomSelect.displayName = "Select";

export default CustomSelect;
