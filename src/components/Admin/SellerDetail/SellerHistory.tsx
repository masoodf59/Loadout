import type { ReactNode } from "react";
import AdminRating from "../Rating/Rating";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import Skeleton from "react-loading-skeleton";

interface StatusesProps {
  label?: string;
  color?: string;
  bgColor?: string;
  icon?: ReactNode;
  Verifylabel?: string;
}
interface SellerProps {
  heading?: string;
  img: string;
  title: string;
  email: string;
  desc?: string;
  reviews: number;
  ratingCount?: number;
  reviewPercentage?: string;
  statuses: StatusesProps[];
  types: StatusesProps[];
  loading?: boolean;
  error?: boolean;
}

const SellerHistory: React.FC<SellerProps> = ({
  heading,
  img,
  title,
  email,
  desc,
  statuses,
  types,
  reviews,
  ratingCount,
  reviewPercentage,
  loading = false,
  error = false,
}) => {
  return (
    <div className="bg-wrapper w-full h-full">
      {heading && (
        <h2 className="font-bold !text-lg md:!text-xl mb-2">{heading}</h2>
      )}

      {error && !loading ? (
        <div className="flex flex-col items-center justify-center py-10 text-center text-red-500">
          <FaTimesCircle size={30} className="mb-2" />
          <p className="text-sm font-semibold">Failed to load seller details</p>
        </div>
      ) : (
        <div
          className={`flex justify-between flex-wrap items-center gap-2 ${
            desc ? "mb-5" : "mb-0"
          }`}
        >
          {loading ? (
            <div className="flex gap-2 items-center">
              <Skeleton
                circle
                height={56}
                width={56}
                baseColor="#f0f0f0"
                highlightColor="#e0e0e0"
              />
              <div>
                <Skeleton width={100} height={14} />
                <Skeleton width={120} height={10} />
                <Skeleton width={80} height={12} />
              </div>
            </div>
          ) : (
            <div className="flex gap-2 items-center">
              <img
                src={img}
                alt="profile icon"
                className="rounded-full w-12 h-12 md:w-14 md:h-14 object-cover"
              />
              <div className="text-[#444444] text-sm font-normal">
                <h5 className="text-sm md:text-base font-bold text-black">
                  {title}
                </h5>
                <p>{email}</p>
              </div>
            </div>
          )}

          <div>
            <h5 className="text-base font-normal text-black mb-1">Status:</h5>
            <div className="flex flex-wrap items-center gap-1">
              {loading ? (
                Array(2)
                  .fill(null)
                  .map((_, idx) => (
                    <Skeleton
                      key={idx}
                      width={80}
                      height={24}
                      style={{ borderRadius: 1000 }}
                    />
                  ))
              ) : (
                <>
                  {statuses?.length > 0 && (
                    <div
                      className="inline-flex items-center gap-1 rounded-full px-2 py-1"
                      style={{
                        background:
                          statuses[0]?.label?.toLowerCase() === "active"
                            ? "#E6F4EA"
                            : "#FDECEA",
                      }}
                    >
                      {statuses[0]?.label?.toLowerCase() === "active" ? (
                        <FaCheckCircle
                          style={{ color: "#079455", fontSize: "14px" }}
                        />
                      ) : (
                        <FaTimesCircle
                          style={{ color: "#D93025", fontSize: "14px" }}
                        />
                      )}
                      <span
                        className="text-xs font-medium"
                        style={{
                          color:
                            statuses[0]?.label?.toLowerCase() === "active"
                              ? "#079455"
                              : "#D93025",
                        }}
                      >
                        {statuses[0]?.label}
                      </span>
                    </div>
                  )}
                  {statuses?.length > 1 && (
                    <div
                      className="inline-flex items-center gap-1 rounded-full px-2 py-1"
                      style={{
                        background:
                          statuses[1]?.Verifylabel?.toLowerCase() === "verified"
                            ? "#E6F4EA"
                            : "#FDECEA",
                      }}
                    >
                      {statuses[1]?.Verifylabel?.toLowerCase() ===
                      "verified" ? (
                        <FaCheckCircle
                          style={{ color: "#079455", fontSize: "14px" }}
                        />
                      ) : (
                        <FaTimesCircle
                          style={{ color: "#D93025", fontSize: "14px" }}
                        />
                      )}
                      <span
                        className="text-xs font-medium"
                        style={{
                          color:
                            statuses[1]?.Verifylabel?.toLowerCase() ===
                            "verified"
                              ? "#079455"
                              : "#D93025",
                        }}
                      >
                        {statuses[1]?.Verifylabel}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <div>
            <h5 className="text-base font-normal text-black mb-1">
              Tier type:
            </h5>
            <div className="flex flex-wrap gap-1">
              {loading
                ? Array(1)
                    .fill(null)
                    .map((_, idx) => (
                      <Skeleton
                        key={idx}
                        width={90}
                        height={24}
                        borderRadius={1000}
                      />
                    ))
                : types.map((type, idx) => (
                    <div
                      key={idx}
                      className="inline-flex items-center whitespace-nowrap gap-1 rounded-[1000px] p-2"
                      style={{
                        background: type.bgColor || "#FFF5C9",
                      }}
                    >
                      {type.icon}
                      <span
                        className="text-xs font-medium"
                        style={{ color: type.color || "#FFD000" }}
                      >
                        {type.label}
                      </span>
                    </div>
                  ))}
            </div>
          </div>

          <div>
            {loading ? (
              <Skeleton width={120} height={14} />
            ) : (
              <>
                <h5 className="!text-base font-medium mb-1">
                  {reviews?.toFixed(1)} ({ratingCount} {"reviews"})
                </h5>
                <AdminRating count={reviews} />
              </>
            )}
          </div>
        </div>
      )}

      {desc && !loading && !error && (
        <div className="bg-[#F3F8FB] rounded-lg p-4 text-sm font-normal mb-2">
          <p>{desc}</p>
        </div>
      )}
    </div>
  );
};

export default SellerHistory;
