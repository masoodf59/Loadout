import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GetAllPoliciesData } from "@src/api/Services/Admin/LegalDocumentServices";

const Disclaimer: React.FC = () => {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const FetchPrivacyPolicyData = async () => {
    try {
      const resp = await GetAllPoliciesData();

      if (resp?.success === true) {
        const GetPolicyData =
          resp?.payload?.records?.filter(
            (val: any) => val?.title === "Disclaimer",
          ) || [];

        setContent(GetPolicyData[0]?.description || "");
      }
    } catch (error) {
      console.error("Error fetching disclaimer:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchPrivacyPolicyData();
  }, []);

  return (
    <div className="2xl:max-w-[70%] mx-auto w-[98%] mx-auto px-4 pb-16 lg:px-0">
      {/* Breadcrumb */}
      <nav className="my-8 text-sm text-[#252525]">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        &gt; <span className="text-black font-medium">Disclaimer</span>
      </nav>

      {/* Page Content */}
      <div className="flex flex-col">
        <h1 className="!text-[36px] font-suisse !text-black !font-bold mb-6">
          Loadout Disclaimer & Liability Notice
        </h1>

        {loading ? (
          <div className="space-y-4 animate-pulse">
            {/* Skeleton Lines */}
            <div className="h-4 bg-gray-300 rounded w-[90%]"></div>
            <div className="h-4 bg-gray-300 rounded w-[95%]"></div>
            <div className="h-4 bg-gray-300 rounded w-[85%]"></div>
            <div className="h-4 bg-gray-300 rounded w-[80%]"></div>
            <div className="h-4 bg-gray-300 rounded w-[92%]"></div>
            <div className="h-4 bg-gray-300 rounded w-[88%]"></div>
            <div className="h-4 bg-gray-300 rounded w-[88%]"></div>
            <div className="h-4 bg-gray-300 rounded w-[88%]"></div>
            <div className="h-4 bg-gray-300 rounded w-[88%]"></div>
          </div>
        ) : (
          <div
            className="prose myBlog"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}
      </div>
    </div>
  );
};

export default Disclaimer;
