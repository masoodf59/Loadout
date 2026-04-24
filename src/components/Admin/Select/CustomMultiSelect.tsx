// CustomMultiSelect.tsx
import React from "react";
import Select from "react-select";
import type { MultiValue } from "react-select";

interface Option {
  label: string;
  value: string | number;
}

interface CustomMultiSelectProps {
  label: string;
  options: Option[];
  value: (string | number)[];
  onChange: (values: (string | number)[]) => void;
  placeholder?: string;
}

const CustomMultiSelect: React.FC<CustomMultiSelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = "Select",
}) => {
  // Convert values to react-select format
  const selectedOptions = options.filter((option) =>
    value.includes(option.value),
  );

  const handleChange = (selected: MultiValue<Option>) => {
    onChange(selected.map((item) => item.value));
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      {label && (
        <label style={{ display: "block", marginBottom: "0.5rem" }}>
          {label}
        </label>
      )}
      <Select
        isMulti
        options={options}
        value={selectedOptions}
        onChange={handleChange}
        placeholder={placeholder}
      />
    </div>
  );
};

export default CustomMultiSelect;
