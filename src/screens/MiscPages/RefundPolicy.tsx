import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GetAllPoliciesData } from "@src/api/Services/Admin/LegalDocumentServices";

// Skeleton Loader Component
const TextSkeleton = ({ lines = 5 }: { lines?: number }) => {
  return (
    <div className="animate-pulse space-y-3 mt-4">
      {[...Array(lines)].map((_, i) => (
        <div
          key={i}
          className="h-4 bg-gray-200 rounded w-full"
          style={{ opacity: i % 2 === 0 ? 0.7 : 1 }}
        ></div>
      ))}
    </div>
  );
};

const RefundPolicy: React.FC = () => {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const FetchPrivacyPolicyData = async () => {
    setLoading(true);
    const resp = await GetAllPoliciesData();
    if (resp?.success === true) {
      const GetPolicyData = resp?.payload?.records?.filter(
        (val: any) => val?.title === "Refund & Cancellation Policy",
      );
      setContent(GetPolicyData[0]?.description || "");
    }
    setLoading(false);
  };

  useEffect(() => {
    FetchPrivacyPolicyData();
  }, []);

  return (
    <div className="2xl:max-w-[70%] mx-auto w-[98%] mx-auto px-4 pb-16 lg:px-0">
      <nav className="my-8 text-sm text-[#252525]">
        <Link to="/">Home</Link> &gt;{" "}
        <span className="text-black font-medium">Refund Policy</span>
      </nav>

      <div className="flex flex-col">
        <div>
          <h1 className="!text-[36px] font-suisse !text-black !font-bold">
            Refund & Cancellation Policy
          </h1>
        </div>

        <section className="mt-4">
          {loading ? (
            <TextSkeleton lines={12} />
          ) : (
            <div
              className="text-sm font-suisse text-[#252525] myBlog"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
        </section>
      </div>
    </div>
  );
};

export default RefundPolicy;
