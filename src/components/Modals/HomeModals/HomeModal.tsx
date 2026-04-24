import {
  arrowBlack,
  FilledTickBox,
  WhiteArrow,
  WhiteUncheckedBox,
} from "@components/Global/Icon";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface HomeModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const HomeModal: React.FC<HomeModalProps> = ({ isVisible, onClose }) => {
  const [isDisabled, setIsDisabled] = useState(false);
  const [selected, setSelected] = useState(false);
  const [showModal, setShowModal] = useState(isVisible);

  useEffect(() => {
    const isAdult =
      localStorage.getItem("isAdult") || sessionStorage.getItem("isAdult");
    if (isAdult === "true") {
      onClose();
    } else if (isAdult === "false") {
      setShowModal(true);
      setIsDisabled(true);
    } else {
      setShowModal(true);
    }
  }, [onClose]);
  const handleYes = () => {
    if (selected) {
      localStorage.setItem("isAdult", "true");
    } else {
      sessionStorage.setItem("isAdult", "true");
    }
    setShowModal(false);
    // onClose();
  };

  const handleNo = () => {
    toast.warning("Sorry, you must be 18 or older to use this website.");
    setIsDisabled(true);
    localStorage.setItem("isAdult", "false");
  };
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      <div className="relative lg:max-w-[609px] w-full bg-[#212A35] py-10 px-6 text-center rounded-xl shadow-xl animate-fadeIn">
        <h3 className="font-bold mb-2 !text-white text-2xl">Are you 18+?</h3>
        <p className="text-white mb-6 italic">
          You must be of legal age to enter this website.
        </p>

        <div className="flex lg:flex-row flex-col justify-center gap-3 mb-6">
          <button
            onClick={handleYes}
            // disabled={isDisabled}
            className={`group w-full border border-[#556B2F] font-bold rounded-[6px] lg:py-4 py-3 
              flex items-center justify-center overflow-hidden transition-all duration-300 cursor-pointer
                bg-[#079455] text-white hover:bg-white hover:text-black
              `}
          >
            <span className="flex items-center gap-2 transition-all duration-300 group-hover:flex-row-reverse group-hover:gap-4">
              {!isDisabled && (
                <>
                  <img
                    src={WhiteArrow}
                    alt=""
                    className="transition-all duration-300 group-hover:hidden"
                  />
                  <img
                    src={arrowBlack}
                    alt=""
                    className="hidden transition-all duration-300 group-hover:inline group-hover:translate-x-1"
                  />
                </>
              )}
              <span className="transition-all duration-300">
                Yes, I am 18 or older
              </span>
            </span>
          </button>

          <button
            onClick={handleNo}
            disabled={isDisabled}
            className={`group w-full border border-[#556B2F] font-bold rounded-[6px] lg:py-4 py-3 
              flex items-center justify-center overflow-hidden transition-all duration-300 cursor-pointer ${
                isDisabled
                  ? "bg-gray-500 text-gray-300 cursor-not-allowed"
                  : "bg-[#DB0A16] text-white hover:bg-white hover:text-black"
              }`}
          >
            <span className="flex items-center gap-2 transition-all duration-300 group-hover:flex-row-reverse group-hover:gap-4">
              {!isDisabled && (
                <>
                  <img
                    src={WhiteArrow}
                    alt=""
                    className="transition-all duration-300 group-hover:hidden"
                  />
                  <img
                    src={arrowBlack}
                    alt=""
                    className="hidden transition-all duration-300 group-hover:inline group-hover:translate-x-1"
                  />
                </>
              )}
              <span className="transition-all duration-300">
                No, I am under 18
              </span>
            </span>
          </button>
        </div>

        <label
          className={`flex items-center gap-2 text-white justify-center
             cursor-pointer
          `}
          onClick={() => setSelected(!selected)}
        >
          <span className="w-5 h-5 flex items-center justify-center">
            {selected ? (
              <img src={FilledTickBox} className="w-5 h-5" />
            ) : (
              <img src={WhiteUncheckedBox} className="w-5 h-5" />
            )}
          </span>
          <span>Remember Me</span>
        </label>
      </div>
    </div>
  );
};

export default HomeModal;
