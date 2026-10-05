// Import necessary libraries
"use client";
import React from "react";
import dynamic from "next/dynamic";
// import { ApexOptions } from 'apexcharts'; // Commenting out the import to avoid conflict

const ReactApexChart = dynamic(
  () => import("react-apexcharts").then((mod) => mod.default),
  {
    ssr: false,
  }
);
import CustomApexOptions from "@/src/types/AdminFinancialChart";
import adminFinancialApi from "@/src/redux/features/admin-api/adminFinancialApi";

const HomeChart: React.FC = () => {
  // const [windowWidth, setWindowWidth] = useState<number>(0); // State to hold window width
  const [showDropdown, setShowDropdown] = React.useState(false);

  const currentYear = new Date().getFullYear();

  const [selectedRange, setSelectedRange] = React.useState(currentYear);

  const { data: chartData } =
    adminFinancialApi.useGetFinancialChartQuery(undefined);
  console.log(chartData, "chartData");

  const yearRanges = chartData?.yearRanges || [];

  // useEffect(() => {
  //   // Set the window width when the component mounts
  //   setWindowWidth(window.innerWidth);

  //   // Optional: Update the window width on resize
  //   const handleResize = () => setWindowWidth(window.innerWidth);
  //   window.addEventListener("resize", handleResize);

  //   // Cleanup the event listener on component unmount
  //   return () => window.removeEventListener("resize", handleResize);
  // }, []);

  // const earningsData = [
  //   { date: "2024-01-10", amount: 7000 },
  //   { date: "2024-01-20", amount: 6000 },
  //   { date: "2024-01-29", amount: 4000 },
  //   { date: "2024-02-05", amount: 8000 },
  //   { date: "2024-02-15", amount: 12000 },
  //   { date: "2024-02-28", amount: 9500 },
  //   { date: "2024-03-08", amount: 15000 },
  //   { date: "2024-03-18", amount: 18000 },
  //   { date: "2024-03-30", amount: 11000 },
  //   { date: "2024-04-10", amount: 22000 },
  //   { date: "2024-04-22", amount: 19000 },
  //   { date: "2024-04-30", amount: 16000 },
  //   { date: "2024-05-05", amount: 28000 },
  //   { date: "2025-05-18", amount: 31000 },
  //   { date: "2024-05-31", amount: 19000 },
  //   // { date: "2024-06-12", amount: 21000 },
  //   // { date: "2024-06-25", amount: 18000 },
  //   // { date: "2024-06-30", amount: 24000 },
  //   { date: "2024-07-08", amount: 31000 },
  //   { date: "2024-07-20", amount: 27000 },
  //   { date: "2024-07-31", amount: 22000 },
  //   { date: "2024-08-10", amount: 19000 },
  //   { date: "2024-08-21", amount: 25000 },
  //   { date: "2024-08-30", amount: 28000 },
  //   { date: "2024-09-08", amount: 23000 },
  //   { date: "2024-09-20", amount: 20000 },
  //   { date: "2024-09-30", amount: 17000 },
  //   { date: "2024-10-12", amount: 26000 },
  //   { date: "2024-10-25", amount: 22000 },
  //   { date: "2024-10-31", amount: 19000 },
  //   { date: "2024-11-10", amount: 15000 },
  //   { date: "2024-11-22", amount: 18000 },
  //   { date: "2024-11-30", amount: 28000 },
  //   { date: "2024-12-30", amount: 21000 },
  //   { date: "2025-12-08", amount: 24000 },
  //   { date: "2025-12-20", amount: 20000 },
  //   { date: "2025-12-31", amount: 32000 },
  // ];

  console.log(chartData, "chartdata");

  const earningsData = chartData?.earningsData || [];

  const filteredData = earningsData
    ?.filter(
      (item) => new Date(item.date).getFullYear() === Number(selectedRange)
    )
    ?.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    ?.map((item) => ({
      x: new Date(item.date).toISOString(),
      y: item.amount,
    }));

  const maxY = Math.max(...filteredData.map((d) => d.y)) || 1000;
  const minY = Math.min(...filteredData.map((d) => d.y)) || 100;

  const options: CustomApexOptions = {
    chart: {
      height: 319,
      type: "line",
      zoom: {
        enabled: false,
      },
      toolbar: {
        show: false,
        opacity: 0.3,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "straight", // Smooth lines
      width: 2,
      colors: ["#548885"], // Increase the width of the line for better visibility
    },
    title: {
      // text: "Monthly Health Condition",
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "semibold",
        color: "#004D49",
        fontFamily: "inter",
      },
    },
    grid: {
      show: true,
      borderColor: "#E6E6E6",
      position: "back",
      padding: {
        top: 20, // Set the top padding
        right: 15, // Set the right padding
        bottom: 20, // Set the bottom padding
        left: 15, // Set the left padding
      },
      xaxis: {
        lines: {
          show: true, // Show vertical grid lines (column lines)
        },
      },
      yaxis: {
        lines: {
          show: true, // Hide horizontal grid lines (row lines)
        },
      },
    },
    xaxis: {
      type: "datetime",
      min: new Date(`${selectedRange}-01-01`).getTime(),
      max: new Date(`${selectedRange}-12-31`).getTime(),
      tickAmount: 12,
      tickPlacement: "on",
      axisBorder: {
        show: true,
      },
      axisTicks: {
        show: true,
      },
      labels: {
        format: "MMM",
        datetimeUTC: false,
        style: {
          fontSize: "12px",
          colors: "#888",
        },
      },
      // labels: {
      //   formatter: function (value) {
      //     const date = new Date(value);
      //     const month = date.toLocaleString("default", { month: "short" });
      //     return month;
      //     // const months = [
      //     //   "Jan",
      //     //   "Feb",
      //     //   "Mar",
      //     //   "Apr",
      //     //   "May",
      //     //   "Jun",
      //     //   "Jul",
      //     //   "Aug",
      //     //   "Sep",
      //     //   "Oct",
      //     //   "Nov",
      //     //   "Dec",
      //     // ];
      //     // return months[date.getMonth()];
      //   },
      //   style: {
      //     fontSize: "16px",
      //     fontWeight: "bold",
      //     colors: "rgba(25, 32, 49, 0.40)",
      //     fontFamily: "inter",
      //   },
      // },
    },
    yaxis: {
      max: maxY + minY,
      tickAmount: 6,
      forceNiceScale: true, // Set the maximum value to 10000 (10k)
      labels: {
        formatter: function (value: number): string {
          return Math.round(value / 1000) + "k";
        },
        style: {
          fontSize: "14px",
          fontWeight: "bold",
          colors: "rgba(25, 32, 49, 0.40)",
          fontFamily: "inter",
        },
        offsetX: -5,
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        type: "vertical",
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: "#4DD493", // Green color from your gradient
            opacity: 0.4,
          },
          {
            offset: 100,
            color: "#4DD48B", // Slightly different green for the gradient
            opacity: 0,
          },
        ],
      },
    },
    // markers: {
    //   size: windowWidth < 768 ? 4 : 8, // Use the state variable for window width
    //   colors: ["#fff"], // Set the background color to white
    //   strokeColors: "#4DD493", // Set the border color to green
    //   strokeWidth: windowWidth < 768 ? 2 : 4, // Use the state variable for window width
    //   shape: "circle",
    //   hover: {
    //     size: windowWidth < 768 ? 4 : 8, // Use the state variable for window width
    //   },
    // },

    tooltip: {
      enabled: true,
      custom: ({ series, seriesIndex, dataPointIndex, w }) =>
        generateCustomTooltip(series, seriesIndex, dataPointIndex, w.globals),
    },

    series: [
      {
        name: "Earnings",
        data: filteredData,
      },
    ],
    hover: {
      size: 4,
      sizeOffset: 0,
    },
  };

  return (
    <div className="">
      <EarningsHeader
        selectedRange={selectedRange}
        setSelectedRange={setSelectedRange}
        showDropdown={showDropdown}
        setShowDropdown={setShowDropdown}
        yearRanges={yearRanges}
        totalIncome={chartData?.totalAmmount}
      />
      <div className="w-full overflow-x-auto overflow-y-hidden">
        <div className="min-w-[600px]  h-full">
          <ReactApexChart
            options={options}
            series={options.series}
            type="area"
            height={380}
            width="100%"
          />
        </div>
      </div>
    </div>
  );
};

export default HomeChart;

// const upArrowIcon = (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="26"
//     height="26"
//     viewBox="0 0 26 26"
//     fill="none"
//   >
//     <path
//       d="M22.1274 21.4205C22.1274 21.6227 22.047 21.8167 21.904 21.9597C21.761 22.1027 21.5671 22.183 21.3649 22.183H4.59059C4.38837 22.183 4.19444 22.1027 4.05145 21.9597C3.90846 21.8167 3.82812 21.6227 3.82812 21.4205C3.82812 21.2183 3.90846 21.0244 4.05145 20.8814C4.19444 20.7384 4.38837 20.6581 4.59059 20.6581H21.3649C21.5671 20.6581 21.761 20.7384 21.904 20.8814C22.047 21.0244 22.1274 21.2183 22.1274 21.4205ZM8.40293 17.6082C8.50309 17.6083 8.60228 17.5886 8.69484 17.5503C8.7874 17.5121 8.87152 17.4559 8.94238 17.3852L18.315 8.01157V15.3208C18.315 15.523 18.3953 15.7169 18.5383 15.8599C18.6813 16.0029 18.8753 16.0832 19.0775 16.0832C19.2797 16.0832 19.4736 16.0029 19.6166 15.8599C19.7596 15.7169 19.84 15.523 19.84 15.3208V6.17116C19.84 5.96894 19.7596 5.775 19.6166 5.63201C19.4736 5.48902 19.2797 5.40869 19.0775 5.40869H9.92787C9.72565 5.40869 9.53171 5.48902 9.38872 5.63201C9.24573 5.775 9.1654 5.96894 9.1654 6.17116C9.1654 6.37338 9.24573 6.56732 9.38872 6.71031C9.53171 6.8533 9.72565 6.93363 9.92787 6.93363H17.2371L7.86349 16.3063C7.75673 16.4129 7.68402 16.5488 7.65455 16.6968C7.62508 16.8448 7.64018 16.9982 7.69794 17.1376C7.7557 17.277 7.85352 17.3961 7.97902 17.4799C8.10451 17.5636 8.25204 17.6083 8.40293 17.6082Z"
//       fill="#1EC55C"
//     />
//   </svg>
// );

const generateCustomTooltip = (
  series: number[][],
  seriesIndex: number,
  dataPointIndex: number,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  globals: any
) => {
  const rawDate = globals.seriesX[seriesIndex][dataPointIndex];
  const date = new Date(rawDate);

  const formattedDate = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const value = series[seriesIndex][dataPointIndex].toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

  return `
    <div style="
      background: rgba(0, 0, 0, 0.75);
      color: white;
      padding: 8px 12px;
      border-radius: 8px;
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      text-align: left;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    ">
      <div style="opacity: 0.9; margin-bottom: 4px;">${formattedDate}</div>
      <div style="font-size: 15px; font-weight: 700;">${value}</div>
    </div>
  `;
};

//header components
const EarningsHeader = ({
  selectedRange,
  setSelectedRange,
  showDropdown,
  setShowDropdown,
  yearRanges,
  totalIncome,
}: {
  selectedRange: number;
  setSelectedRange: (year: number) => void;
  showDropdown: boolean;
  setShowDropdown: (state: boolean) => void;
  yearRanges: string[];
  totalIncome: string;
}) => {
  return (
    <div className="w-full rounded-lg">
      <div className="flex flex-wrap justify-between items-center mb-4 gap-3">
        <h3 className="text-[#060609] font-serif text-2xl leading-[150%]">
          Earnings
        </h3>
        <div className="relative">
          <div
            className="text-sm text-gray-600 flex items-center gap-1 cursor-pointer border border-gray-300 rounded-lg px-3 py-2 bg-white shadow-sm"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            Year {selectedRange}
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
            <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg z-10 border border-gray-100">
              {yearRanges?.map((year) => (
                <div
                  key={year}
                  className="px-6 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-700"
                  onClick={() => {
                    setSelectedRange(Number(year));
                    setShowDropdown(false);
                  }}
                >
                  Year {year}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between bg-[#F9FAFB] md:px-7 px-4 md:py-4 py-3 rounded-md mt-6 gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-[#919191] text-sm md:text-base font-medium tracking-wide">
            Total Income
          </h2>
          <h1 className="text-[#060609] text-lg md:text-2xl font-bold leading-[130%]">
            ${totalIncome}
          </h1>
        </div>
        {/* <div className="flex flex-col gap-1">
          <h2 className="text-[#919191] text-sm md:text-base font-medium tracking-wide">
            Return
          </h2>
          <h1 className="flex items-center text-[#1EC55C] text-base md:text-lg font-medium">
            {upArrowIcon} 2.45%
          </h1>
        </div> */}
      </div>
    </div>
  );
};
