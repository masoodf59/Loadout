import { useState, type JSX } from "react";
import Account from "./Components/Account";
import Security from "./Components/Security";
import PlanVerification from "./Components/PlanVerification";
import { Link } from "react-router-dom";
import { User, Shield, CheckCircle, BarChart2 } from "lucide-react";
import Verification from "./Components/Verification";

const MyProfile: React.FC = () => {
  const [showDetailPage, setShowDetailPage] = useState(false);

  const [activeTab, setActiveTab] = useState<
    "account" | "security" | "plan-verification" | "verification"
  >("account");

  const tabComponents: Record<typeof activeTab, JSX.Element> = {
    account: <Account />,
    security: <Security />,
    "plan-verification": <PlanVerification />,
    verification: <Verification />,
  };

  const tabs = [
    { key: "account", label: "Account", icon: <User size={18} /> },
    { key: "security", label: "Security", icon: <Shield size={18} /> },
    {
      key: "plan-verification",
      label: "Subscription Plan",
      icon: <CheckCircle size={18} />,
    },
    {
      key: "verification",
      label: "Verification",
      icon: <BarChart2 size={18} />,
    },
  ] as const;

  return (
    <div>
      {!showDetailPage ? (
        <div className="pt-14 pb-8 w-[96%] 2xl:max-w-[70%] mx-auto ">
          <nav className="px-6 text-sm text-gray-500 mb-8">
            <Link to="/">Home</Link> &gt;{" "}
            <span className="font-semibold text-black">My Profile</span>
          </nav>

          <div className="px-8 border-b border-[var(--color-border-black-10)]">
            <div className="flex gap-4 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  className={`flex items-center gap-2 px-4 pb-3 whitespace-nowrap cursor-pointer ${
                    activeTab === tab.key
                      ? "border-b border-[#173B6C] font-medium text-[#173B6C]"
                      : "bg-white text-[#1F2937] font-medium"
                  }`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">{tabComponents[activeTab]}</div>
        </div>
      ) : (
        <div>Detail Page Content</div>
      )}
    </div>
  );
};

export default MyProfile;
