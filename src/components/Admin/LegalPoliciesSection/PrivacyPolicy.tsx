import {
  GetAllPoliciesData,
  UpdatePolicyData,
} from "@src/api/Services/Admin/LegalDocumentServices";
import CommonButton from "@src/components/Buttons/CommonButton";
import JoditEditor from "jodit-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function AdminPrivacyPolicy() {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [policyData, setPolicyData] = useState(null);

  const FetchPrivacyPolicyData = async () => {
    const resp = await GetAllPoliciesData();
    if (resp?.success == true) {
      const GetPolicyData = resp?.payload?.records?.filter(
        (val: any) => val?.title == "Privacy Policy",
      );
      setPolicyData(GetPolicyData);
      setContent(GetPolicyData[0]?.description);
    }
  };

  const placeholder = "";
  const config = useMemo(
    () => ({
      readonly: false,
      placeholder,
      style: { height: 600 },
    }),
    [placeholder],
  );

  const handleSubmit = async () => {
    try {
      const payload = {
        description: content,
      };
      const resp = await UpdatePolicyData(payload);
      if (resp?.success == true) {
        toast.success(resp?.message);
        FetchPrivacyPolicyData();
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    FetchPrivacyPolicyData();
  }, []);
  return (
    <>
      <div>
        <h4>Privacy Policy</h4>
      </div>
      <div className="mt-3">
        <JoditEditor
          ref={editor}
          value={content}
          config={config}
          tabIndex={1}
          onBlur={(newContent) => setContent(newContent)}
        />
      </div>
      <CommonButton
        label={loading ? "Submitting..." : "Submit"}
        buttonContainerStyle="bg-[#FDC700] h-[48px] mt-4"
        buttonTextStyle="text-sm font-bold"
        disabled={loading}
        onClick={handleSubmit}
      />
    </>
  );
}
