import { ReactSVG } from "react-svg";

type CommonButtonType = {
  left_icon?: string | React.ReactNode;
  right_icon?: string | React.ReactNode;
  label?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  buttonContainerStyle?: string;
  buttonTextStyle?: string;
  leftIconStyle?: string;
  rightIconStyle?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

const CommonButton: React.FC<CommonButtonType> = ({
  left_icon,
  right_icon,
  label,
  onClick,
  buttonContainerStyle,
  buttonTextStyle,
  leftIconStyle,
  rightIconStyle,
  type = "button",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`lg:w-fit md:w-fit  lg:px-8 lg:py-3.5 px-5 py-2 rounded-6 flex items-center justify-center gap-1.5 capitalized
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} 
        ${buttonContainerStyle}`}
    >
      {typeof left_icon === "string" ? (
        <ReactSVG src={left_icon} className={leftIconStyle} />
      ) : (
        left_icon
      )}

      {label && <span className={buttonTextStyle}>{label}</span>}

      {typeof right_icon === "string" ? (
        <ReactSVG src={right_icon} className={rightIconStyle} />
      ) : (
        right_icon
      )}
    </button>
  );
};

export default CommonButton;
