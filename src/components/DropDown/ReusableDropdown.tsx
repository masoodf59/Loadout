type DropdownItem = {
  label?: string;
  text?: string;
  icon?: React.ReactNode;
  onClick?: (row: any) => void;
};

type ReusableDropdownProps = {
  items: DropdownItem[];
  showIcons?: boolean;
  containerClass?: string;
};

const ReusableDropdown: React.FC<ReusableDropdownProps> = ({
  items,
  showIcons = true,
  containerClass,
}) => {
  return (
    <div
      className={`rounded-lg bg-white shadow-md px-2 py-3 ${containerClass}`}
    >
      {items.map((item, idx) => (
        <button
          key={idx}
          onClick={item.onClick}
          className="flex items-start gap-3 w-full text-left p-2 rounded-md hover:bg-gray-100 transition"
        >
          {showIcons && item.icon && (
            <span className="w-8 h-8 text-gray-600">
              {typeof item.icon === "string" ? (
                <img src={item.icon} alt="icon" className="w-[24px] h-[24px" />
              ) : (
                item.icon
              )}
            </span>
          )}
          <div className="flex flex-col">
            <span className="text-sm font-medium text-black cursor-pointer">
              {item.label}
            </span>
            <div className="text-sm font-medium text-gray-600 cursor-pointer">
              {item.text}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ReusableDropdown;
