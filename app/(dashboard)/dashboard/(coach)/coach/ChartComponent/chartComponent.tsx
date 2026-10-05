"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import coachIncomeChart from "@/src/redux/features/coach-api/coachIncomeChart";

// Dynamically import ApexCharts with SSR disabled
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => <div>Loading Chart...</div>,
});

const IncomeChart = () => {
  // Add state for dropdown
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [selectedRange, setSelectedRange] = React.useState("6");

  const { data: chartDatas } =
    coachIncomeChart.useGetCoachIncomeChartQuery(selectedRange);

  // Add this near your other constants
  const monthRanges = [
    { value: "3", label: "Last 3 months" },
    { value: "6", label: "Last 6 months" },
    { value: "9", label: "Last 9 months" },
    { value: "12", label: "Last 12 months" },
  ];

  // Get current month and year
  const currentDate = new Date();
  const monthNames = chartDatas?.chartData?.monthNames || [];

  // Get 6 months starting from January
  const getSixMonths = () => {
    const months = [];
    // Start from January (0) and get next 6 months
    for (let i = 0; i < 6; i++) {
      months.push(monthNames[i]);
    }
    return months;
  };

  const months = getSixMonths();
  const currentMonth = monthNames[currentDate.getMonth()];
  const currentMonthIndex = months.indexOf(currentMonth);
  
  // Generate colors based on relationship to current month
const colors = monthNames.map((month, index) => {

   const isLast = index === monthNames.length - 1;
console.log(index,isLast)
  if (index < currentMonthIndex - 1) {
    return "#A6C1C0"; // Light teal for past months
  } else if (index === currentMonthIndex || isLast) {
    return "#004D49"; // Dark teal for the current month
  } else {
    return "#D0E1D8"; // Light grey for future months
  }
});

  // Chart data
  // const seriesData = [
  //   { x: "Jan", y: 80000 },
  //   { x: "Feb", y: 200000 },
  //   { x: "Mar", y: 500000 },
  //   { x: "Apr", y: 600000 },
  //   { x: "May", y: 1000000 },
  //   { x: "Jun", y: 500000 },
  // ];
  const seriesData = chartDatas?.chartData?.seriesData || [];
  // Dynamically calculate the max Y-axis value with a buffer
  const maxYValue = Math.max(...seriesData?.map((item) => item.y)) * 1;

  const options = {
    series: [
      {
        name: "Income",
        data: seriesData,
      },
    ],
    chart: {
      height: 350,
      type: "bar",
      toolbar: { show: false },
      background: "transparent",
      parentHeightOffset: 10,
    },
    plotOptions: {
      bar: {
        columnWidth: "40%",
        borderRadius: 4,
        distributed: true,
      },
    },
    colors: colors,
    dataLabels: {
      enabled: false,
    },
    states: {
      hover: {
        filter: {
          type: "",
        },
      },
      active: {
        filter: {
          type: "none",
        },
      },
    },
    grid: {
      show: true,
      borderColor: "#E2E8F0",
      strokeDashArray: 4,
      position: "back",
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: false,
    },
    tooltip: {
      enabled: true,
      custom: function ({
        series,
        seriesIndex,
        dataPointIndex,
      }: {
        series: number[][];
        seriesIndex: number;
        dataPointIndex: number;
      }) {
        const value = series[seriesIndex][dataPointIndex];

        // const formattedValue =
        //   value >= 1000000
        //     ? `$${(value / 1000000)}M`
        //     : value >= 1000
        //     ? `$${(value / 1000)}k`
        //     : `$${value}`;

        return `<div style="background: #1E293B; color: white; padding: 8px 12px; border-radius: 6px; font-size: 16px; text-align: center; font-family: 'Inter', sans-serif;">
          <strong>$${value}</strong>
        </div>`;
      },
    },
    annotations: {
      points: [
        {
          label: {
            borderColor: "#1E293B",
            style: {
              color: "#FFF",
              background: "#1E293B",
              padding: {
                left: 10,
                right: 10,
                top: 5,
                bottom: 5,
              },
              borderRadius: 4,
            },
          },
        },
      ],
    },
    xaxis: {
      categories: monthNames,
      labels: {
        style: {
          fontSize: "14px",
          colors: "#4B4B4B",
        },
      },
      axisBorder: {
        show: true,
      },
      axisTicks: {
        show: true,
      },
    },
    yaxis: {
      min: 0,
      max: maxYValue, // Set dynamic max value
      tickAmount: 6, // Adjusted to 6 for better intervals
      labels: {
        formatter: function (val: number) {
          if (val >= 1000000) return `${Math.round(val / 1000000)}M`; // 1M format
          if (val >= 1000) return `${Math.round(val / 1000)}k`; // 200k, 400k, etc.
          return val.toString();
        },
        style: {
          colors: "#6B7280",
          fontSize: "14px",
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
  };

  return (
    <div className="w-full p-4 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium text-[#1E1E1E] inter text-sm leading-[160%]">
          Monthly Income
        </h3>
        <div className="relative">
          <div
            className="text-sm text-gray-500 flex items-center gap-1 cursor-pointer border border-gray-300 rounded-lg px-3 py-2 bg-white shadow-sm"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            {monthRanges.find((range) => range.value === selectedRange)?.label}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 ml-1 transition-transform ${
                showDropdown ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg z-10 border border-gray-100">
              {monthRanges.map((range) => (
                <div
                  key={range.value}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm text-gray-700"
                  onClick={() => {
                    setSelectedRange(range.value);
                    setShowDropdown(false);
                  }}
                >
                  {range.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div id="chart" className="w-full h-[350px] relative">
        <ReactApexChart
          options={options as ApexOptions}
          series={options.series}
          type="bar"
          height={350}
        />
      </div>
    </div>
  );
};

export default IncomeChart;
