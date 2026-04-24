import CommonButton from "@components/Buttons/CommonButton";
import React from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import Skeleton from "react-loading-skeleton";
import { useNavigate } from "react-router-dom";
interface btnsProps {
  label: string;
  icon?: React.ReactNode;
  styling?: string;
  onClick?: () => void;
  disable?: boolean;
}
interface titleProps {
  title: string;
  loading?: boolean;
  error?: boolean;
  onBack?: () => void;
  btns?: btnsProps[];
}
const MainTitle: React.FC<titleProps> = ({
  title,
  loading,
  error,
  btns = [],
  onBack,
}) => {
  const navigate = useNavigate();
  return (
    <div className="flex justify-between items-center flex-wrap gap-2 mb-4">
      <div className="flex items-center gap-2">
        <div
          onClick={onBack ? onBack : () => navigate(-1)}
          className="cursor-pointer"
        >
          <IoArrowBackOutline size={24} />
        </div>
        {loading ? (
          <Skeleton width={100} height={15} />
        ) : error ? (
          <span className="text-red-500 text-sm font-semibold">
            Failed to load
          </span>
        ) : (
          <h4 className="!text-lg md:!text-2xl font-bold font-roboto">
            {title}
          </h4>
        )}
      </div>
      <div className="flex flex-wrap w-full sm:w-auto sm:flex-nowrap gap-2">
        {!loading && !error && (
          <div className="flex flex-wrap w-full sm:w-auto sm:flex-nowrap gap-2">
            {btns?.map((btn, i) => (
              <CommonButton
                key={i}
                label={btn.label}
                left_icon={btn.icon}
                buttonContainerStyle={btn.styling}
                onClick={btn.onClick}
                disabled={btn?.disable}
                buttonTextStyle="text-sm whitespace-nowrap"
              />
            ))}
          </div>
        )}
        {loading && (
          <div className="flex flex-wrap w-full sm:w-auto sm:flex-nowrap gap-2">
            {[...Array(2)].map((_, i) => (
              <Skeleton key={i} width={100} height={36} borderRadius={8} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MainTitle;
