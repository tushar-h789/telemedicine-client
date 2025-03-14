import React from 'react';
import Chart from 'react-apexcharts';

const DonutChart: React.FC = () => {
    const options: ApexCharts.ApexOptions = {
        chart: {
            type: 'donut',
        },
        labels: ['Gym', 'Doctor', 'Coach', 'Doctor'],
        colors: ['#22CAAD', '#548885', '#F9C80E', '#EB3D4D'], // Matched colors from image 1
        legend: {
            show: false, // Hide the default legend as we'll create a custom one
        },
        dataLabels: {
            enabled: false,
        },
        plotOptions: {
            pie: {
                donut: {
                    size: '70%',
                    labels: {
                        show: false
                    }
                },
                expandOnClick: false,
            },
        },
        stroke: {
            width: 0,
        },
        tooltip: {
            enabled: false,
        },
    };

    // Values match the percentages in image 1
    const series: number[] = [30, 40, 20, 10];

    return (
        <div className="flex flex-col items-center">
            <h2 className="text-2xl font-bold text-[#004D49] leading-[150%] self-start">Department Overview</h2>
            <div className="relative w-64 h-64 my-[20px]">
                <Chart options={options} series={series} type="donut" height="100%" />
                <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 leading-[130%] text-[32px] dmSerif  text-[#004D49]">
                    100%
                </span>
            </div>

            {/* Custom legend */}
            <div className="flex justify-between inter leading-[160%]  text-[#A4A4A4] w-full gap-y-2 text-sm">
                <div className='flex flex-col gap-2'>
                    <div className="flex items-center ">
                        <span className="w-2 h-2 rounded-full bg-[#22CAAD] mr-2"></span>
                        <span>Gym {series[0]}%</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-[#548885] mr-2"></span>
                        <span>Coach {series[1]}%</span>
                    </div>
                </div>
                <div className='flex flex-col gap-2'>
                    <div className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-[#F9C80E] mr-2"></span>
                        <span>Doctor {series[2]}%</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-[#EB3D4D] mr-2"></span>
                        <span>Doctor {series[3]}%</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DonutChart;