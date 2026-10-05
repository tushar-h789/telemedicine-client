import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { ApexOptions } from 'apexcharts';

// Dynamically import Chart component to avoid SSR issues
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const AdminDashboardChart: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>("2024");

  // Sample data for the chart
  const chartData = {
    satisfied: [8800, 6100, 4200, 8700, 3500, 8600, 7200, 7400, 8600, 8500, 7600, 8600],
    average: [5000, 8100, 8000, 7400, 5200, 2600, 5200, 5100, 5100, 7000, 8700, 5100],
    unsatisfied: [3000, 2700, 5700, 3400, 3500, 3400, 3400, 3300, 3400, 2500, 2200, 2000]
  };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: 350,
      stacked: false,
      toolbar: { show: false },
      fontFamily: 'inter, sans-serif',
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 4,
        columnWidth: '50%', // ✅ Reduces the bar width without making it too thin
      },
    },
    dataLabels: { enabled: false },
    stroke: {
      show: true,
      width: 3, // ✅ Adds better bar spacing
      colors: ['transparent'],
    },
    xaxis: {
      categories: months,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: '#9ca3af', fontSize: '14px' },
      },
    },
    yaxis: {
      min: 2000,
      max: 10000,
      tickAmount: 5,
      labels: {
        formatter: function (val) {
          return val.toFixed(0) === '10000' ? '10k' : (val / 1000) + 'k';
        },
        style: { colors: '#9ca3af', fontSize: '14px' },
      },
    },
    colors: ['#3e8177', '#22b8cf', '#f43f5e'],
    legend: { show: false },
    fill: { opacity: 1 },
    grid: {
      borderColor: '#f3f4f6',
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
    },
    tooltip: {
      enabled: true,
      shared: false, // ✅ Prevents wide hover selection
      intersect: true, // ✅ Ensures tooltip appears only when hovering over a bar
      y: {
        formatter: function (val) {
          return val.toLocaleString();
        },
      },
    },
    responsive: [
      {
        breakpoint: 640,
        options: {
          plotOptions: {
            bar: { columnWidth: '60%' }, // ✅ Adjusts for smaller screens
          },
        },
      },
    ],
    states: {
      active: {
        filter: {
          type: 'none'
        }
      }
    },
  };

  const series = [
    { name: 'Satisfied', data: chartData.satisfied },
    { name: 'Average', data: chartData.average },
    { name: 'Unsatisfied', data: chartData.unsatisfied },
  ];

  // Toggle dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const years = ["2024", "2023", "2022", "2021"];

  return (
    <div className="w-full bg-white inter rounded-[12px]">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-base leading-[160%] text-[#004D49] font-medium">Consumer Reviews</h2>
        
        {/* Year dropdown */}
        <div className="relative">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center justify-between w-[104px] h-[36px] px-4 py-2 text-sm border leading-[160%] cursor-pointer border-[#DCE4E8] rounded-[6px] focus:outline-none"
          >
            {selectedYear}
            <svg 
              className={`w-4 h-4 ml-2 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 z-10 w-full border border-[#DCE4E8] rounded-lg shadow-lg">
              {years.map((year) => (
                <button
                  key={year}
                  className="block w-full px-4 py-2 text-sm text-left hover:bg-gray-100"
                  onClick={() => {
                    setSelectedYear(year);
                    setIsDropdownOpen(false);
                  }}
                >
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center space-x-6 mb-6">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-[#3e8177] mr-2"></div>
          <span className="text-gray-500">Satisfied</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-[#22b8cf] mr-2"></div>
          <span className="text-gray-500">Average</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-[#f43f5e] mr-2"></div>
          <span className="text-gray-500">Unsatisfied</span>
        </div>
      </div>
      
      {/* Chart */}
      <div className="">
        <Chart 
          options={options} 
          series={series} 
          type="bar" 
          height={350} 
        />
      </div>
    </div>
  );
};

export default AdminDashboardChart;
