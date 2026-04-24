import { useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@src/utils/utils";
import { inputVariantStyles } from "./inputVariantStyles";
import { Eye, EyeOff } from "lucide-react";

type InputVariant = keyof typeof inputVariantStyles;

interface PrimaryInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: string;
  label?: string;
  variant?: InputVariant;
  error?: string;
  placeholder?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  inputId?: string;
  showToggle?: boolean;
  required?: boolean;
  className?: string;
  labelClass?: string;
  wrapperClass?: string;
  disabled?: boolean;
  importantText?: string;
}

const PrimaryInput: React.FC<PrimaryInputProps> = ({
  type = "text",
  label,
  variant = "default",
  error,
  placeholder,
  icon,
  iconPosition = "right",
  inputId,
  showToggle = false,
  required = false,
  className,
  labelClass,
  wrapperClass,
  disabled = false,
  importantText,

  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isTextarea = type === "textarea";

  return (
    <div
      className={cn(
        "text-[#252525] font-medium text-[16px] w-full",
        wrapperClass,
      )}
    >
      {label && (
        <label className={cn("mb-[5px] block", labelClass)} htmlFor={inputId}>
          {label}
          <span className="text-xs text-gray-500">{importantText}</span>
          {required && <span className="text-red-500"> *</span>}
        </label>
      )}

      <div className="relative w-full mb-1">
        {icon && iconPosition === "left" && !isTextarea && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}

        {isTextarea ? (
          <div className="relative w-full">
            <textarea
              id={inputId}
              placeholder={placeholder}
              className={cn(
                "w-full min-h-[100px] resize-none",
                inputVariantStyles[variant],
                error && "border-[var(--danger)] focus:ring-[var(--danger)]",
                className,
              )}
              disabled={disabled}
              onKeyDown={(e) => {
                e.stopPropagation(); // prevents form submit on Enter
              }}
              {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          </div>
        ) : (
          <input
            id={inputId}
            type={
              type === "password" && showToggle
                ? showPassword
                  ? "text"
                  : "password"
                : type
            }
            placeholder={placeholder}
            className={cn(
              "w-full",
              inputVariantStyles[variant],
              error && "border-[var(--danger)] focus:ring-[var(--danger)]",
              icon && iconPosition === "left" && "pl-10",
              (icon && iconPosition === "right") ||
                (type === "password" && showToggle)
                ? "pr-12"
                : "",
              disabled && "bg-[#F5F5F5] cursor-not-allowed opacity-60",
              className,
            )}
            // required={required}
            disabled={disabled}
            {...rest}
          />
        )}

        {!isTextarea &&
        ((icon && iconPosition === "right") ||
          (type === "password" && showToggle)) ? (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-500">
            {icon && iconPosition === "right" && <span>{icon}</span>}
            {type === "password" && showToggle && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                className="focus:outline-none"
              >
                {showPassword ? (
                  <Eye className="w-[18px] h-[18px] cursor-pointer" />
                ) : (
                  <EyeOff className="w-[18px] h-[18px] cursor-pointer" />
                )}
              </button>
            )}
          </div>
        ) : null}
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
};

export default PrimaryInput;
