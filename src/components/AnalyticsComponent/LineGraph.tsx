import { UserProductGraph } from "@src/api/Services/MyProfileServices";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function TrafficOverTimeChart() {
  const [chartData, setChartData] = useState([]);
  const [viewData, setViewData] = useState("yearly");
  const fetchProductGraphData = async () => {
    try {
      const resp = await UserProductGraph(viewData);
      if (resp?.success) {
        const newResp = resp?.payload?.map((val: any) => {
          if (viewData === "yearly") {
            return val;
          } else {
            return {
              month: val?.day,
              impressions: val?.impressions,
              saves: val?.saves,
            };
          }
        });
        setChartData(newResp);
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    fetchProductGraphData();
  }, [viewData]);
  return (
    <>
      <div className="flex items-center justify-between mb-7">
        <p className="font-semibold text-xl text-gray-900">TrafficOver Time</p>
        <select
          className="text-sm border border-gray-200 bg-gray-200 rounded-md px-3 py-2 outline-none"
          onChange={(e) => setViewData(e.target.value)}
        >
          <option value={"yearly"}>Yearly</option>
          <option value={"monthly"}>Monthly</option>
        </select>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E5E7EB"
          />

          <XAxis
            dataKey="month"
            tick={{ fill: "#6B7280", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tick={{ fill: "#6B7280", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip />

          <Legend iconType="circle" wrapperStyle={{ paddingTop: 10 }} />

          <Line
            type="monotone"
            dataKey="impressions"
            stroke="#252525"
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
          />
          <Line
            type="monotone"
            dataKey="saves"
            stroke="#cac147ff"
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
}
