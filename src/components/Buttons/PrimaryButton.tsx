import React from "react";
import { FaSpinner } from "react-icons/fa";
import { Link } from "react-router-dom";

type PrimaryBtnProps = {
  btnText?: string;
  btnTextClass?: string;
  btnClass?: string;
  btnInnerClass?: string;
  img?: string;
  showImg?: boolean;
  imgClass?: string;
  onClick?: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;
  linkTo?: string;
  imgPosition?: "left" | "right";
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
};

export const PrimaryButton: React.FC<PrimaryBtnProps> = ({
  btnText,
  btnTextClass,
  btnClass,
  btnInnerClass,
  img,
  showImg,
  imgClass,
  onClick,
  linkTo,
  imgPosition = "left",
  isLoading = false,
  type = "button",
}) => {
  const imageElement = showImg && (
    <img src={img} className={imgClass} alt="btn-icon" />
  );
  const textElement = <span className={btnTextClass}>{btnText}</span>;

  const content = (
    <div
      className={`flex items-center gap-x-1 justify-center ${btnInnerClass}`}
    >
      {imgPosition === "left" ? (
        <>
          {imageElement}
          {textElement}
        </>
      ) : (
        <>
          {textElement}
          {imageElement}
        </>
      )}
    </div>
  );

  if (linkTo) {
    return (
      <Link
        to={linkTo}
        className={`rounded-lg flex items-center justify-center cursor-pointer w-full ${btnClass}`}
      >
        {isLoading ? <FaSpinner /> : content}
      </Link>
    );
  }

  return (
    <button
      className={`lg:rounded-lg rounded-6 flex items-center justify-center cursor-pointer w-full ${btnClass}`}
      onClick={onClick}
      type={type}
    >
      {isLoading ? <FaSpinner /> : content}
    </button>
  );
};
