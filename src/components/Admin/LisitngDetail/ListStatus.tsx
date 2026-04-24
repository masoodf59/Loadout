import React from "react";
import FeaturedIcon from "../../../assets/Admin/Icons/featured.svg";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import { IoTicketSharp } from "react-icons/io5";
interface option {
  label: string;
  icon?: React.ReactNode;
  img?: string;
}
type statusType = "Active" | "Pending" | "Inactive" | "Sold";
interface listProps {
  desc: string;
  price: number | string;
  statusList: option[];
  loading?: boolean;
  error?: boolean;
  status?: string;
  featured?: boolean;
}
const ListStatus: React.FC<listProps> = ({
  desc,
  price,
  statusList,
  featured,
  status,
  loading,
  error,
}) => {
  return (
    <div>
      <div className="mb-5 flex flex-wrap sm:flex-nowrap gap-4 sm:gap-1">
        <div className="bg-wrapper w-full flex justify-between flex-wrap items-center gap-1">
          <h5 className="!text-lg md:!text-xl font-bold">List Status:</h5>
          <div className="flex gap-1 flex-wrap items-center">
            {status?.toLocaleLowerCase() === "active" ? (
              <div className="bg-[#F3F8FB] rounded-[1000px] inline-flex gap-1 items-center p-2 text-sm font-normal">
                <IoIosCheckmarkCircle color="#079455" size={16} />
                {/* {list.img && (
                  <img src={list.img} alt="featured icon" className="w-4 h-4" />
                )} */}
                <span>{status}</span>
              </div>
            ) : status === "Inactive" ? (
              <div className="bg-[#F3F8FB] rounded-[1000px] inline-flex gap-1 items-center p-2 text-sm font-normal">
                <IoIosCheckmarkCircle color="#079455" size={16} />
                {/* {list.img && (
                  <img src={list.img} alt="featured icon" className="w-4 h-4" />
                )} */}
                <span>{status}</span>
              </div>
            ) : status === "Pending" ? (
              <div className="bg-[#F3F8FB] rounded-[1000px] inline-flex gap-1 items-center p-2 text-sm font-normal">
                <IoIosCheckmarkCircle color="#079455" size={16} />
                {/* {list.img && (
                  <img src={list.img} alt="featured icon" className="w-4 h-4" />
                )} */}
                <span>{status}</span>
              </div>
            ) : (
              <div className="bg-[#F3F8FB] rounded-[1000px] inline-flex gap-1 items-center p-2 text-sm font-normal">
                {status == "active" ? (
                  <IoIosCheckmarkCircle color="#079455" size={16} />
                ) : status == "sold" ? (
                  <IoTicketSharp color="blue" size={16} />
                ) : (
                  <IoIosCloseCircle color="#ba1414" size={16} />
                )}
                {/* {list.img && (
                  <img src={list.img} alt="featured icon" className="w-4 h-4" />
                )} */}
                <span>{status}</span>
              </div>
            )}
            {featured ? (
              <div className="bg-[#F3F8FB] rounded-[1000px] inline-flex gap-1 items-center p-2 text-sm font-normal">
                <img
                  src={FeaturedIcon}
                  alt="featured icon"
                  className="w-4 h-4"
                />

                <span>Featured</span>
              </div>
            ) : (
              <div className="bg-[#F3F8FB] rounded-[1000px] inline-flex gap-1 items-center p-2 text-sm font-normal">
                <img
                  src={FeaturedIcon}
                  alt="featured icon"
                  className="w-4 h-4"
                />
                <span>Not Featured</span>
              </div>
            )}
          </div>
        </div>
        <div className="bg-wrapper w-full sm:w-auto text-lg md:text-xl font-normal flex gap-1 items-center">
          <span>Price:</span>
          <h5 className="!text-lg md:!text-xl font-bold">${price}</h5>
        </div>
      </div>
      <div className="bg-wrapper mb-5">
        <h5 className="!text-lg md:!text-xl font-bold mb-4">Description:</h5>
        <div className="text-sm font-normal bg-[#F3F8FB] rounded-lg p-4">
          <p>{desc}</p>
        </div>
      </div>
    </div>
  );
};

export default ListStatus;
