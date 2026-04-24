import { calendar } from "@components/Global/Icon";
import { termsData } from "@data/termsData";
import { GetAllPoliciesData } from "@src/api/Services/Admin/LegalDocumentServices";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Simple Paragraph Skeleton Loader
const TextSkeleton = ({ lines = 10 }: { lines?: number }) => {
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

const TermsOfUse: React.FC = () => {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const FetchPrivacyPolicyData = async () => {
    setLoading(true);
    const resp = await GetAllPoliciesData();
    if (resp?.success == true) {
      const GetPolicyData = resp?.payload?.records?.filter(
        (val: any) => val?.title === "Terms & Conditions",
      );

      setContent(GetPolicyData[0]?.description || "");
    }
    setLoading(false);
  };

  useEffect(() => {
    FetchPrivacyPolicyData();
  }, []);

  return (
    <div className="2xl:max-w-[70%] w-[99%] mx-auto px-4 pb-16 lg:px-0">
      <nav className="my-8 text-sm text-[#252525]">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        &gt; <span className="text-black font-medium">Terms of Use</span>
      </nav>

      <div className="flex flex-col">
        <div>
          <h1 className="!text-[36px] font-suisse !text-black !font-bold">
            Loadout Terms of Service
          </h1>

          {/* Skeleton or Content */}
          {loading ? (
            <TextSkeleton lines={14} />
          ) : (
            <div
              className="mt-4 text-sm font-suisse text-[#252525] myBlog"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
