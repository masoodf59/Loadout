import { useEffect, useState } from "react";

const ACCESS_CODE = "1775";

export default function AccessGuard({ children }: any) {
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null);
  const [tooltip, setTooltip] = useState("Copy email");

  const handleCopy = async () => {
    await navigator.clipboard.writeText("support@loadoutp2p.com");
    setTooltip("Copied!");
    setTimeout(() => setTooltip("Copy email"), 2000);
  };

  useEffect(() => {
    const storedAccess = localStorage.getItem("app_access");

    if (storedAccess === "granted") {
      setIsAllowed(true);
      return;
    }

    const userCode = window.prompt("Enter Access Code");

    if (userCode === ACCESS_CODE) {
      localStorage.setItem("app_access", "granted");
      setIsAllowed(true);
    } else {
      setIsAllowed(false);
    }
  }, []);

  if (isAllowed === null) return null;

  if (isAllowed === false) {
    return (
      <div className="text-center mt-50 md:mt-55 lg:mt-65 px-3">
        <h2>Access Denied ❌</h2>
        <p>
          You do not have permission to access this application. <br />
          Please contact our support team at{" "}
          <span className="relative group inline-block">
            <span
              onClick={handleCopy}
              className="font-medium text-blue-600 cursor-pointer"
            >
              support@loadoutp2p.com
            </span>

            {/* Tooltip */}
            <span
              className="absolute left-1/2 -translate-x-1/2 -bottom-8 
                             bg-black text-white text-xs rounded px-2 py-1 
                             opacity-0 group-hover:opacity-100 
                             transition-opacity duration-200 whitespace-nowrap"
            >
              {tooltip}
            </span>
          </span>
          .
        </p>

        <button
          onClick={() => {
            const userCode = window.prompt("Enter Access Code");

            if (userCode === ACCESS_CODE) {
              localStorage.setItem("app_access", "granted");
              setIsAllowed(true);
            }
          }}
          className="px-4 py-2 mt-5 bg-green-700 cursor-pointer rounded-md text-white font-medium"
        >
          Try Again
        </button>
      </div>
    );
  }

  return children;
}
