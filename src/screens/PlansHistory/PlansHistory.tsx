import { useState, type JSX } from "react";
import { Link } from "react-router-dom";
import RecentSubscriptionInvoices from "./Components/RecentSubscriptionInvoices";
import ExpiredSubscriptions from "./Components/ExpiredSubscriptions";

const PlansHistory: React.FC = () => {
  const [showDetailPage, setShowDetailPage] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "recentSubscriptionInvoices" | "expiredSubscriptions" >("recentSubscriptionInvoices");

  const tabComponents: Record<typeof activeTab, JSX.Element> = {
    recentSubscriptionInvoices: <RecentSubscriptionInvoices />,
    expiredSubscriptions: <ExpiredSubscriptions />
  };

  const tabs = [
    { key: "recentSubscriptionInvoices", label: "Recent Subscription Invoices"},
    { key: "expiredSubscriptions", label: "Expired Subscriptions" },
  ] as const;

  return (
    <div>
      {!showDetailPage ? (
        <div className="pt-14 pb-8 container">
          <nav className="px-6 text-sm text-gray-500 mb-8">
            <Link to="/">Home</Link> &gt;{" "}
            <span className="font-semibold text-black">Sell</span>
          </nav>

          <div className="px-8 border-b border-[var(--color-border-black-10)]">
            <div className="flex gap-4 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  className={`flex items-center gap-2 px-4 pb-3 whitespace-nowrap ${
                    activeTab === tab.key
                      ? "border-b border-[#173B6C] font-medium text-[#173B6C]"
                      : "bg-white text-[#1F2937] font-medium"
                  }`}
                  onClick={() => setActiveTab(tab.key)}
                >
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

export default PlansHistory;
