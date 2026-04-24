import Stats from "./Stats";
import ListedSellerTable from "./ListedSellerTable";
import SupportTicketTable from "./SupportTicketTable";
import SellerChart from "./Charts";
import FilterDropdown from "../FilterDropdown";
import SellerIcon from "../../../assets/Admin/Icons/sellers-active-icon.svg";
import ListingIcon from "../../../assets/Admin/Icons/listings-active-icon.svg";
import DollarIcon from "../../../assets/Admin/Icons/dollar-icon.svg";
import MessagesIcon from "../../../assets/Admin/Icons/messages-icon.svg";
import {
  GetDashboardCardsData,
  GetDashboardSellersData,
} from "@src/api/Services/Admin/DashboardServices";
import { useCallback, useEffect, useState } from "react";

const Dashboard = () => {
  const [timeData, setTimeData] = useState("");
  const [tiersData, setTiersData] = useState<any>([]);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const data = [
    {
      icon: SellerIcon,
      count: dashboardData?.newRegisteredUsers || 0,
      desc: "Registered users",
    },
    {
      icon: MessagesIcon,
      count: dashboardData?.newTickets || 0,
      desc: "New ticket openings",
    },
    {
      icon: DollarIcon,
      count: dashboardData?.revenueEarned || 0,
      desc: "Revenue earned",
    },
    {
      icon: ListingIcon,
      count: dashboardData?.activeListings || 0,
      desc: "Active listings",
    },
  ];
  const options = [
    { value: "yearly", label: "Yearly" },
    { value: "monthly", label: "Monthly" },
    { value: "weekly", label: "Weekly" },
  ];

  const FetchAllSellerStatsData = async () => {
    try {
      const resp = await GetDashboardSellersData(timeData);
      if (resp.success == true) {
        setTiersData(resp?.payload?.data);
      }
    } catch (error) {
      throw error;
    }
  };

  const FetchCardsData = useCallback(async () => {
    try {
      setLoading(true);
      const resp = await GetDashboardCardsData();
      if (resp.success == true) {
        setDashboardData(resp?.payload);
        setLoading(false);
      }
    } catch (error) {
      throw error;
    }
  }, []);

  useEffect(() => {
    FetchCardsData();
  }, []);

  useEffect(() => {
    FetchAllSellerStatsData();
  }, [timeData]);
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 bg-white rounded-[10px] mb-5">
        <Stats data={data} loading={loading} />
      </div>
      <div className="flex flex-col md:flex-row gap-2 mb-5">
        <div className="flex-grow-1 bg-white rounded-[10px]">
          <div className="p-4 flex flex-wrap md:flex-nowrap items-baseline justify-between mb-4 w-full">
            <h3 className="text-[#3E3E3E] !text-lg md:!text-xl">
              Most selling tiers
            </h3>

            <FilterDropdown
              values={options}
              bgColor="#F5F5F5"
              value={timeData}
              onChange={(val: any) => setTimeData(val)}
            />
          </div>
          <SellerChart apiData={tiersData} />
        </div>
      </div>
      <ListedSellerTable />
      <SupportTicketTable />
    </div>
  );
};

export default Dashboard;
