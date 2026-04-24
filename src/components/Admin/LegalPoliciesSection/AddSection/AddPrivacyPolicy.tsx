import CommonButton from "@src/components/Buttons/CommonButton";
import JoditEditor from "jodit-react";
import React, { useEffect, useMemo, useRef, useState } from "react";

export default function AddAdminPrivacyPolicy() {
  const editor = useRef(null);

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const placeholder = "Start typing..";
  const config = useMemo(
    () => ({
      readonly: false,
      placeholder,
      style: { height: 600 },
    }),
    [placeholder],
  );

  const handleSubmit = () => {};

  return (
    <>
      <h4>Privacy Policy</h4>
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
