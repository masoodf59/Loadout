import { CloseCircle } from "@components/Global/Icon";
import React, { useEffect } from "react";
import type { ReactNode } from "react";
import ReactDOM from "react-dom";

import { ReactSVG } from "react-svg";

interface ModalStructureProps {
  isVisible?: boolean;
  children: ReactNode;
  modalClassName?: string;
  onClose: () => void;
  closeIcon?: string;
  borderBtn?: string;
  labelText?: string;
  showCrossIcon?: boolean;
}

const ModalStructure: React.FC<ModalStructureProps> = ({
  isVisible,
  children,
  modalClassName = "",
  onClose,
  labelText,
  closeIcon,
  showCrossIcon = false,
}) => {
  useEffect(() => {
    document.body.style.overflowY = isVisible ? "hidden" : "scroll";
    return () => {
      document.body.style.overflowY = "scroll";
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return ReactDOM.createPortal(
    <>
      <div onClick={onClose} className="fixed inset-0 z-50 bg-[#00000035]" />

      <div
        className={`fixed z-999  max-w-[calc(100%-32px)]  max-h-[100vh] overflow-hidden rounded-xl px-6 py-5 bg-white shadow-lg ${modalClassName}`}
        style={{
          top: "50%",
          left: "50%",

          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className={`flex ${labelText ? "justify-between" : "justify-end"}`}
        >
          {labelText && (
            <p className="font-semibold text-[22px]">{labelText}</p>
          )}
          {showCrossIcon === true && (
            <button
              onClick={onClose}
              className="p-[2px] text-black transition rounded-full cursor-pointer"
            >
              <ReactSVG src={closeIcon ?? CloseCircle} />
            </button>
          )}
        </div>

        <div className="overflow-y-auto max-h-[90vh] pr-2">{children}</div>
      </div>
    </>,
    document.getElementById("modal-root") as HTMLElement,
  );
};

export default ModalStructure;
