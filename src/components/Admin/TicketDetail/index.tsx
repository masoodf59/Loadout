import { IoIosArrowDown } from "react-icons/io";
import MainTitle from "../MainHeading";
import CommonButton from "@components/Buttons/CommonButton";
import { useParams } from "react-router-dom";
import {
  GetTicketDetail,
  UpdateTicketStatus,
} from "@src/api/Services/TickerServices";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { getImage } from "@src/utils/GetImageUrl";
import { PostFallBackImg } from "@src/components/Global/Icon";

const normalizeStatus = (status?: string) =>
  status?.toString().toLowerCase().replace(/[_\s]/g, "");

const formatStatusLabel = (status?: string) => {
  if (!status) return "";

  return status
    .toString()
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const getStatusColor = (status?: string) => {
  switch (normalizeStatus(status)) {
    case "approved":
      return "text-[#067647] border-2 border-[#067647]";
    case "rejected":
      return "text-[#B42318] border-2 border-[#D92D20]";
    case "inprogress":
      return "text-[#B54708] border-2 border-[#DC6803]";
    case "pending":
      return "text-[#1570EF] border-2 border-[#1570EF]";
    default:
      return "text-gray-500 border-2 border-gray-300";
  }
};

const StatusValues = [
  { label: "Approved", value: "approved" },
  { label: "Pending", value: "pending" },
  { label: "Rejected", value: "rejected" },
  { label: "In Progress", value: "in progress" },
];

const TicketDetail = () => {
  const { id } = useParams();
  const [ticketDetail, setTicketDetail] = useState<any>(null);
  const [showOptions, setShowOptions] = useState(false);

  const getTicketDetail = async () => {
    try {
      const resp = await GetTicketDetail(id);
      if (resp?.success) {
        setTicketDetail(resp.payload);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateStatus = async (status: string) => {
    try {
      const resp = await UpdateTicketStatus(id, { status });
      if (resp?.success) {
        toast.success("Ticket status updated successfully");
        setShowOptions(false);
        getTicketDetail();
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getTicketDetail();
  }, [id]);

  return (
    <div>
      <div className="mb-4">
        <MainTitle
          title={`Ticket #${ticketDetail?.id}: ${ticketDetail?.category}`}
        />
      </div>

      <div className="flex flex-wrap items-start md:flex-nowrap gap-2 mb-4">
        <div className="bg-wrapper gap-3 md:gap-7 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-3 2xl:grid-cols-5">
            <div className="flex flex-col gap-1 text-sm">
              <strong className="text-base">Username:</strong>
              <span>{ticketDetail?.username}</span>
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <strong className="text-base">Email:</strong>
              <span>{ticketDetail?.email}</span>
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <strong className="text-base">Subject:</strong>
              <span>{ticketDetail?.subject}</span>
            </div>

            <div className="flex flex-col gap-1 text-sm">
              <strong className="text-base">Ticket status:</strong>
              <span
                className={`${getStatusColor(
                  ticketDetail?.status,
                )} rounded-full px-2 w-fit`}
              >
                {formatStatusLabel(ticketDetail?.status)}
              </span>
            </div>

            <div className="flex flex-col gap-1 text-sm">
              <strong className="text-base">Last Updated:</strong>
              <span>
                {ticketDetail?.updated_at
                  ? format(new Date(ticketDetail.updated_at), "dd MMM yyyy")
                  : ""}
              </span>
            </div>

            <div className="flex flex-col gap-1 text-sm">
              <strong className="text-base">Priority:</strong>
              <span>{ticketDetail?.priority}</span>
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <strong className="text-base">Category:</strong>
              <span>{ticketDetail?.category}</span>
            </div>
          </div>
          <div className="flex flex-col gap-1 text-sm mt-5">
            <strong className="text-base">Message:</strong>
            <span>{ticketDetail?.message}</span>
          </div>

          <div className="flex flex-col gap-1 text-sm mt-5">
            <strong className="text-base">Images:</strong>
            <span>
              <img
                src={getImage(ticketDetail?.image, PostFallBackImg)}
                alt=""
                style={{
                  width: "200px",
                  height: "150px",
                  borderRadius: "10px",
                }}
              />
            </span>
          </div>
        </div>

        <div className="bg-wrapper flex flex-col gap-2 w-full md:w-[216px]">
          <h6 className="text-base font-bold">Change status:</h6>

          <div className="relative">
            <CommonButton
              label={formatStatusLabel(ticketDetail?.status)}
              right_icon={<IoIosArrowDown />}
              onClick={() => setShowOptions(!showOptions)}
              buttonContainerStyle="bg-[#17B26A] !px-4 text-white h-[40px]"
            />

            {showOptions && (
              <div className="bg-white rounded-xl absolute right-0 top-full mt-2 z-10 w-40 py-2 shadow-md">
                <ul>
                  {StatusValues.map((item) => (
                    <li
                      key={item.value}
                      className="py-2 px-3 hover:bg-gray-100 rounded-lg cursor-pointer"
                      onClick={() => handleUpdateStatus(item.value)}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
