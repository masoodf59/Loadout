import type { ApexOptions } from "apexcharts";
import React from "react";
import Chart from "react-apexcharts";

interface SellerChartProps {
  apiData: {
    label: string;
    free: number;
    pro: number;
    standard: number;
  }[];
}

const SellerChart: React.FC<SellerChartProps> = ({ apiData }) => {
  const labels = apiData.map((item) => item.label);
  const freeData = apiData.map((item) => item.free);
  const standardData = apiData.map((item) => item.standard);
  const proData = apiData.map((item) => item.pro);

  const options: ApexOptions = {
    chart: {
      type: "bar",
      stacked: false,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: "45%",
        distributed: false,
        dataLabels: { position: "top" },
      },
    },
    colors: ["#2d2d2d", "#1d2a44", "#f9c80e"], // free, standard, pro
    dataLabels: {
      enabled: true,
      formatter: (val: number) =>
        val >= 100 ? "100+" : val.toString(),
      style: {
        colors: ["#fff"],
        fontSize: "12px",
        fontWeight: 700,
      },
    },
    xaxis: {
      categories: labels,
      labels: { style: { fontSize: "12px" } },
    },
    yaxis: {
      min: 0,
      tickAmount: 4,
      labels: {
        formatter: (val: number) =>
          val >= 100 ? "100+" : val.toString(),
      },
    },
    legend: {
      show: true,
      labels: { colors: "#000" },
      markers: { size: 12 },
      position: "bottom",
      horizontalAlign: "center",
      itemMargin: { horizontal: 15 },
      customLegendItems: ["Free Seller", "Standard Seller", "Pro Seller"],
    },
  };

  const series = [
    {
      name: "Free Seller",
      data: freeData,
    },
    {
      name: "Standard Seller",
      data: standardData,
    },
    {
      name: "Pro Seller",
      data: proData,
    },
  ];

  return (
    <div>
      <Chart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default SellerChart;
