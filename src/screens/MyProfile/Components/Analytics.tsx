import React, { useEffect, useMemo, useState } from "react";
import TanDataTable from "@components/Admin/Data-table/TanDataTable";
import { SearchBlack } from "@components/Global/Icon";
import Searchbar from "@components/Searchbar/Searchbar";
import { ReactSVG } from "react-svg";
import FunnelChart from "@src/components/AnalyticsComponent/FunnelChart";
import dollar from "@assets/Icons/dollar.svg";
import layer from "@assets/Icons/layer.svg";
import messages from "@assets/Icons/messagesIcon.svg";
import shop from "@assets/Icons/shopIcon.svg";
import TrafficOverTimeChart from "@src/components/AnalyticsComponent/LineGraph";
import {
  GetAnalyticsListing,
  GetAnalyticsStatData,
} from "@src/api/Services/MyProfileServices";
import useUserStore from "@src/components/Store/UseAuthStore";

type Item = {
  image: string;
  name: string;
};

type AnalyticsRow = {
  id: number;
  item: Item;
  status: string;
  opens: string;
  daysActive: string;
  messages: string;
  bump: string;
  featured: string;
  lastAction: string;
};

interface analyticsDataProp {
  revenue: number;
  activeListings: number;
  impressions: number;
  messages: number;
}

const Analytics: React.FC = () => {
  const { user } = useUserStore();
  const [AnalyticsData, setAnalyticsData] = useState<analyticsDataProp>();
  const [listingPerformance, setListingPerformance] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const activeSubscription = useMemo(
    () =>
      user?.green_subscriptions?.filter((val: any) => val?.status === "active"),
    [],
  );

  const FetchStatData = async () => {
    try {
      const resp = await GetAnalyticsStatData();
      if (resp?.success) {
        setAnalyticsData(resp?.payload);
      }
    } catch (error) {
      throw error;
    }
  };
  const FetchAnalyticsListingData = async () => {
    try {
      const resp = await GetAnalyticsListing();
      if (resp?.success) {
        setListingPerformance(resp?.payload?.records);
      }
    } catch (error) {
      throw error;
    }
  };

  const columns = [
    {
      accessorKey: "item",
      header: "Item ",
      cell: (info: any) => info.getValue(),
    },

    {
      accessorKey: "status",
      header: "Status",
      cell: (info: any) => info.getValue(),
    },
    {
      accessorKey: "opens",
      header: "Opens",
      cell: (info: any) => info.getValue(),
    },
    {
      accessorKey: "daysActive",
      header: "Days Active",
      cell: (info: any) => info.getValue(),
    },
    {
      accessorKey: "messages",
      header: "Messages",
      cell: (info: any) => info.getValue(),
    },
    {
      accessorKey: "bump",
      header: "Bump",
      cell: (info: any) => info.getValue(),
    },
    {
      accessorKey: "featured",
      header: "Featured",
      cell: (info: any) => info.getValue(),
    },
  ];

  const statData = [
    {
      label: "Impressions",
      value: AnalyticsData?.impressions,
      icon: shop,
    },
    {
      label: "Messages",
      value: AnalyticsData?.messages,
      icon: messages,
    },
    {
      label: "Active listings",
      value: AnalyticsData?.activeListings,
      icon: layer,
    },
  ];

  const filterPerformanceData = searchValue
    ? listingPerformance?.filter((val: any) =>
        val?.item?.toLowerCase().includes(searchValue.toLowerCase()),
      )
    : listingPerformance;

  useEffect(() => {
    FetchAnalyticsListingData();
    FetchStatData();
  }, []);
  return (
    <>
      {user?.green_subscriptions[0]?.plan?.name !== "Pro Seller" ? (
        <>
          <p className="text-4xl font-bold mx-6 mt-5">Seller Analytics</p>
          <div className="flex flex-col justify-center items-center h-[30vh]">
            <p className="text-2xl font-semibold text-center px-3">
              This page is only accessible to pro sellers.
            </p>
          </div>
        </>
      ) : (
        <div className="container m-5">
          <p className="text-4xl font-bold mx-6 mb-5">Seller Analytics</p>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 mb-10 mx-5">
            {statData?.map((val: any) => {
              return (
                <>
                  <div className="flex items-center  gap-3 bg-[#FAFAFA] px-4 py-5 rounded-xl">
                    <p className="w-12 h-12 bg-[#E9E9E9] rounded-full flex items-center justify-center">
                      <img src={val?.icon} alt="" />
                    </p>
                    <div>
                      <p className="text-3xl font-bold">{val?.value}</p>
                      <p className="text-md font-medium mt-1 text-gray-800">
                        {val?.label}
                      </p>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
          <div className="flex flex-wrap md:flex-nowrap items-center justify-between mb-5 mx-10">
            <h3 className="text-[#3E3E3E] !text-2xl lg:whitespace-nowrap">
              Listing Performance
            </h3>
            <div className="w-full flex gap-2 items-center justify-end">
              <Searchbar
                showSearchbar={true}
                rightIcon={<ReactSVG src={SearchBlack} />}
                placeholder="Search by Product name."
                onChange={(e) => setSearchValue(e.target.value)}
                containerStyle="flex items-center w-[350px] border border-gray-300 rounded-10 !p-1.5"
              />
            </div>
          </div>

          <div className="mb-10 mx-10">
            <TanDataTable<AnalyticsRow>
              columns={columns}
              data={filterPerformanceData}
              showSort={false}
              showActions={false}
              clickableColumns={[0]}
              showCheckbox={false}
              className={"border border-[#2525251A] rounded-16"}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[65%_35%] xl:grid-cols-[70%_30%] mx-10">
            <div className=" bg-white rounded-lg border border-gray-200 shadow-md pt-2 px-2">
              <TrafficOverTimeChart />
            </div>

            <div>
              <FunnelChart />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Analytics;
