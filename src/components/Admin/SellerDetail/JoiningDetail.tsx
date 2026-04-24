import { BsPatchCheckFill } from "react-icons/bs";
import { VscUnverified } from "react-icons/vsc";
import { FaTimesCircle } from "react-icons/fa";
import Skeleton from "react-loading-skeleton";

type detailProps = {
  date?: string;
  verified?: boolean;
  loading?: boolean;
  error?: boolean;
};

const JoiningDetail = ({
  date,
  verified,
  loading = false,
  error = false,
}: detailProps) => {
  return (
    <div className="bg-wrapper w-full h-full text-sm font-normal text-[#444444]">
      <h5 className="font-bold !text-base text-black mb-1">Joining date:</h5>
      {error && !loading ? (
        <div className="flex flex-col items-center justify-center py-4 text-center text-red-500">
          <FaTimesCircle size={24} className="mb-1" />
          <p className="text-xs font-semibold">
            Failed to load joining details
          </p>
        </div>
      ) : loading ? (
        <div>
          <Skeleton width={120} height={14} className="mb-2" />
          <Skeleton width={90} height={22} borderRadius={1000} />
        </div>
      ) : (
        <>
          <p className="mb-2">{date || "—"}</p>

          {verified ? (
            <div className="bg-[#F3F8FB] rounded-[1000px] p-2 inline-flex items-center gap-1 text-xs font-medium text-black">
              <BsPatchCheckFill color="#0B80D4" size={16} />
              <span>Verified</span>
            </div>
          ) : (
            <div className="bg-[#FFEAE4] text-[#D93025] rounded-[1000px] p-2 inline-flex items-center gap-1 text-xs font-medium">
              <VscUnverified color="#D93025" size={16} />
              <span>Unverified</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default JoiningDetail;
