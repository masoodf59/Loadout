import { useState, useRef, useEffect } from "react";
import type { ReactNode } from "react";
import { IoIosArrowDown } from "react-icons/io";

interface Option {
  label: string;
  value: string | number;
}

interface FilterDropdownProps {
  btnText?: string;
  values?: Option[];
  value?: string | number;
  onChange?: (val: string | number) => void;
  suffixIcon?: ReactNode;
  bgColor?: string;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  btnText = "Filter",
  values = [],
  value,
  onChange,
  suffixIcon = <IoIosArrowDown className="text-black" />,
}) => {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ✅ Handle screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 767);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Handle outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Handle selection
  const handleSelect = (option: Option) => {
    setOpen(false);
    onChange?.(option.value);
  };

  const selectedLabel =
    value && values.length > 0
      ? values.find((item) => item.value === value)?.label || btnText
      : btnText;

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 text-black rounded-lg border border-[#2525251A] bg-white hover:bg-gray-50 transition-all"
      >
        <span className="text-gray-800 font-medium text-sm">
          {selectedLabel}
        </span>
        {suffixIcon}
      </button>

      {open && (
        <div
          className={`absolute ${
            isMobile ? "left-0" : "right-0"
          } mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-[9999] animate-in fade-in-0 zoom-in-95`}
        >
          <ul className="py-1 text-sm text-gray-700 max-h-48 overflow-y-auto">
            {values.length > 0 ? (
              values.map((item, idx) => (
                <li
                  key={idx}
                  onClick={() => handleSelect(item)}
                  className={`px-4 py-2 hover:bg-gray-100 cursor-pointer ${
                    item.value === value ? "bg-gray-100 font-medium" : ""
                  }`}
                >
                  {item.label}
                </li>
              ))
            ) : (
              <li className="px-4 py-2 text-gray-400">No options</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
