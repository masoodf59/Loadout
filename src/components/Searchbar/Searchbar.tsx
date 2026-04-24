import type { FieldValues, UseFormRegister } from "react-hook-form";
import type { ReactNode } from "react";
import type React from "react";
import { RxCross2 } from "react-icons/rx";

type SearchbarType = {
  showSearchbar?: boolean;
  onSubmit?: () => void;
  register?: UseFormRegister<FieldValues>;
  placeholder?: string;
  containerStyle?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  RemoveSearchText?: () => void;
};

const Searchbar: React.FC<SearchbarType> = ({
  showSearchbar = true,
  onSubmit,
  register,
  placeholder,
  containerStyle,
  leftIcon,
  rightIcon,
  value,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  RemoveSearchText,
}) => {
  return (
    <>
      {showSearchbar && (
        <form
          onSubmit={onSubmit}
          className={`flex items-center md:p-0 md:mt-0 rounded-4 ${containerStyle}`}
        >
          {leftIcon && (
            <span className="ms-2 flex items-center">{leftIcon}</span>
          )}

          <input
            {...(register ? register("search") : {})}
            value={value}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            placeholder={placeholder}
            className="outline-0 w-full px-3  placeholder:text-gray-500 placeholder:font-medium"
            onKeyDown={onKeyDown}
          />
          {value?.length > 0 && (
            <RxCross2
              size={20}
              color="black"
              className="cursor-pointer"
              onClick={RemoveSearchText}
            />
          )}
          {rightIcon && (
            <span className="px-1 flex items-center">{rightIcon}</span>
          )}
        </form>
      )}
    </>
  );
};

export default Searchbar;
