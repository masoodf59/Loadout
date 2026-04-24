import { UserProductStatsGraph } from "@src/api/Services/MyProfileServices";
import { useEffect, useState } from "react";

interface FunnelItem {
  label: string;
  value: number;
  color: string;
}
interface graphDataProps {
  createdProducts: number;
  saves: number;
  messages: number;
  open: number;
}

const FunnelChart = () => {
  const [selectData, setSelectData] = useState("yearly");
  const [graphData, setGraphData] = useState<graphDataProps>();

  const widths = ["w-[260px]", "w-[220px]", "w-[190px]", "w-[160px]"];
  const formatToK = (value: number) => {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
    }
    return value.toString();
  };

  const FetchFunnelStats = async () => {
    try {
      const resp = await UserProductStatsGraph(selectData);
      if (resp?.success) {
        setGraphData(resp?.payload);
      }
    } catch (error) {
      throw error;
    }
  };

  const funnelData: FunnelItem[] = [
    {
      label: "Impressions",
      value: graphData?.open || 0,
      color: "#dba203ff",
    },
    {
      label: "Products",
      value: graphData?.createdProducts || 0,
      color: "#9DB1D0",
    },
    { label: "Messages", value: graphData?.messages || 0, color: "#0B2A5B" },
    { label: "Saves", value: graphData?.saves || 0, color: "#111827" },
  ];

  useEffect(() => {
    FetchFunnelStats();
  }, [selectData]);
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm pt-4 pb-7 px-4 w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-7">
        <p className="font-semibold text-xl text-gray-900">Conversion Funnel</p>
        <select
          className="text-sm border border-gray-200 bg-gray-200 rounded-md px-3 py-2 outline-none"
          onChange={(e) => setSelectData(e.target.value)}
        >
          <option value={"yearly"}>Yearly</option>
          <option value={"monthly"}>Monthly</option>
        </select>
      </div>

      {/* Funnel */}
      <div className="flex w-full">
        {/* LEFT – FUNNEL SHAPES */}
        <div className="flex flex-col items-center gap-2 w-full">
          {funnelData.map((item, index) => (
            <div
              key={item.label}
              className={`
                ${widths[index]}
                h-15
                flex items-center justify-center rounded-lg
                text-white text-md font-medium
                clip-funnel
              `}
              style={{ backgroundColor: item.color }}
            >
              {item.label}
            </div>
          ))}
        </div>

        {/* RIGHT – VALUES */}
        <div className="ml-6 flex flex-col justify-between py-1">
          {funnelData.map((item) => (
            <div
              key={item.label}
              className="h-11 flex items-center text-sm font-medium text-gray-800"
            >
              {formatToK(item?.value)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FunnelChart;
