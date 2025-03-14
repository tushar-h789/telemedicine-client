"use client"

import React, { useState, useEffect } from 'react';
import { schedules } from "@/app/(dashboard)/dashboard/_home/_homeData/homeData"
import { FaEllipsisV } from "react-icons/fa";
import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";
import Link from 'next/link';
import PaginationComponent from "@/app/components/shared/Pagination";


interface schedules {
    id: string;
    orderId: string;
    profile: string;
    name: string;
    type: string;
    time: string;
    timeLeft: string;
    date: string;
}

const DashBoardCoachList = ({ title }: { title: string }) => {
    const [showMonths, setShowMonths] = React.useState(false);
    const [selectedMonth, setSelectedMonth] = React.useState("All consumers");
    const [currentPage, setCurrentPage] = React.useState(1);
    const [showTypeFilter, setShowTypeFilter] = React.useState(false);
    const [selectedType, setSelectedType] = React.useState("All types");
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<typeof schedules>([]);
    
    const itemsPerPage = 10;

    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    const types = React.useMemo(() => {
        const uniqueTypes = Array.from(new Set(schedules.map(schedule => schedule.type)));
        return ["All types", ...uniqueTypes];
    }, []);

    // Simulate data fetching
    const fetchData = async () => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            setData(schedules);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // Initial data fetch
    useEffect(() => {
        fetchData();
    }, []);

    // Refetch when filters change
    useEffect(() => {
        fetchData();
    }, [selectedMonth, selectedType]);

    const filteredSchedules = React.useMemo(() => {
        let filtered = data;

        if (selectedMonth !== "All consumers") {
            filtered = filtered.filter(schedule => {
                const scheduleDate = new Date(schedule.date);
                const scheduleMonth = scheduleDate.toLocaleString('en-US', { month: 'long' });
                return scheduleMonth === selectedMonth;
            });
        }

        if (selectedType !== "All types") {
            filtered = filtered.filter(schedule => schedule.type === selectedType);
        }

        return filtered;
    }, [selectedMonth, selectedType, data]);

    // Calculate pagination
    const totalPages = Math.ceil(filteredSchedules.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = filteredSchedules.slice(startIndex, endIndex);

    // Add refs for the dropdown containers
    const monthsRef = React.useRef<HTMLDivElement>(null);
    const typeFilterRef = React.useRef<HTMLDivElement>(null);

    // Add click outside handler
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (monthsRef.current && !monthsRef.current.contains(event.target as Node)) {
                setShowMonths(false);
            }
            if (typeFilterRef.current && !typeFilterRef.current.contains(event.target as Node)) {
                setShowTypeFilter(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className=" bg-[#ffffff] rounded-[12px]">
            <div className="rounded-[12px] p-[18px]  ">
                <div className="flex justify-between">
                    <h2 className="text-2xl dmSerif font-normal leading-[150%] text-[#004D49]">
                        {title}
                    </h2>
                    {isLoading ? (
                        <div className="w-32 h-10 bg-gray-300 rounded animate-pulse"></div>
                    ) : (
                        <div className="relative" ref={title === "Consumer List" ? monthsRef : typeFilterRef}>
                           {title === "Consumer List" ? (
                                <>
                                    <button
                                        onClick={() => setShowMonths(!showMonths)}
                                        className="flex items-center text-[#19203166] cursor-pointer text-sm gap-2 p-2 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]  shadow-sm hover:bg-gray-100"
                                    >
                                        {selectedMonth}
                                        <span className={`transition-transform duration-200 ${showMonths ? 'rotate-180' : ''}`}>
                                            <IoIosArrowDown />
                                        </span>
                                    </button>
                                    {showMonths && (
                                        <div className="absolute right-0 mt-1 w-48 bg-white border border-[#E5E7EB]  rounded-md shadow-lg z-10 max-h-[200px] overflow-y-auto">
                                            <button
                                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                onClick={() => {
                                                    setSelectedMonth("All consumers");
                                                    setShowMonths(false);
                                                }}
                                            >
                                                All consumers
                                            </button>
                                            {months.map((month) => (
                                                <button
                                                    key={month}
                                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                    onClick={() => {
                                                        setSelectedMonth(month);
                                                        setShowMonths(false);
                                                    }}
                                                >
                                                    {month}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <button
                                    onClick={() => setShowTypeFilter(!showTypeFilter)}
                                    className="flex items-center cursor-pointer inter font-normal text-[#19203166] text-sm  gap-2 px-4 py-2 border border-[#19203166] rounded-md bg-[#F9FAFB] shadow-sm hover:bg-gray-100"
                                >
                                    {/* <LucideSettings2 className="w-5 h-5" /> */}
                                    {selectedType}
                                </button>
                            )}
                            {showTypeFilter && (
                                <div className="absolute right-0 mt-1 w-48 bg-white border border-[#E5E7EB] rounded-md shadow-lg z-10">
                                    {types.map((type) => (
                                        <button
                                            key={type}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                            onClick={() => {
                                                setSelectedType(type);
                                                setShowTypeFilter(false);
                                            }}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Table Container */}
                <div className="mt-4  overflow-x-auto">
                    {isLoading ? (
                        <div className="min-w-[860px] lg:min-w-full">
                            {/* Loading skeleton for table header */}
                            <div className="h-12 bg-gray-300 rounded-t animate-pulse mb-2"></div>
                            
                            {/* Loading skeleton for table rows */}
                            {[1, 2, 3, 4, 5].map((item) => (
                                <div 
                                    key={item} 
                                    className="h-16 bg-gray-300 rounded animate-pulse mb-2"
                                ></div>
                            ))}
                        </div>
                    ) : (
                        <table className="min-w-[860px] lg:min-w-full border-collapse">
                            <thead>
                                {title === "Hired Coaches" && <tr className="text-left ">
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Order Id</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Coach Profile</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Types </th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Hired Date</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Meeting Time</th>
                                    {/* <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Time Left</th> */}
                                </tr>
                                }
                                {title === "Schedule List" && <tr className="text-left ">
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Order Id</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Consumer List</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Meeting Time</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Time Left</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Meeting</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Chat</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">More</th>
                                </tr>
                                }
                                {title === "Consumer List" && <tr className="text-left ">
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Order Id</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Consumer Profile</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Hired Date</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Due In</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Price</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Chat</th>
                                    
                                </tr>
                                }
                            </thead>
                            <tbody>
                                {currentItems.map((schedule) => (
                                    <tr key={schedule.id} className=" text-gray-800 inter font-normal text-[14px]">
                                        {title === "Hired Coaches" && (
                                            <>
                                                <td className="p-3 inter font-bold">{schedule.id}</td>
                                                <td className="p-3">{schedule.orderId}</td>
                                                <td className="p-3 flex items-center gap-3">
                                                    <Image
                                                        src={schedule.profile}
                                                        alt={schedule.name}
                                                        width={30}
                                                        height={30}
                                                        className="rounded-full"
                                                    />
                                                    {schedule.name}
                                                </td>
                                                <td className="p-3">{schedule.type}</td>
                                                <td className="p-3">{schedule.date}</td>
                                                <td className="p-3">{schedule.time}</td>
                                                {/* <td className="p-3">{schedule.timeLeft}</td> */}
                                            </>
                                        )}

                                        {title === "Schedule List" && (
                                            <>
                                                <td className="p-3 inter font-bold">{schedule.id}</td>
                                                <td className="p-3">{schedule.orderId}</td>
                                                <td className="p-3 flex items-center gap-3">
                                                    <Image
                                                        src={schedule.profile}
                                                        alt={schedule.name}
                                                        width={30}
                                                        height={30}
                                                        className="rounded-full"
                                                    /> 
                                                    {schedule.name}
                                                </td>
                                                <td className="p-3">{schedule.time}</td>
                                                <td className="p-3">{schedule.timeLeft}</td>
                                                <td className="p-3">
                                                    <button className="px-6 py-[10px] border inter rounded-[4px] text-[#004D49] border-[#004D49] hover:bg-[#004D49] hover:text-white transition">
                                                        Join Meeting
                                                    </button>
                                                </td>
                                                <td className="p-3 underline cursor-pointer">view</td>
                                                <td className="p-3 text-gray-500 cursor-pointer">
                                                    <FaEllipsisV />
                                                </td>
                                                {/* <td className="p-3">{schedule.date}</td> */}
                                            </>
                                        )}

                                        {title === "Consumer List" && (
                                            <>
                                                <td className="p-3 inter font-bold">{schedule.id}</td>
                                                <td className="p-3">{schedule.orderId}</td>
                                                <td className="p-3 flex items-center gap-3">
                                                    <Image
                                                        src={schedule.profile}
                                                        alt={schedule.name}
                                                        width={30}
                                                        height={30}
                                                        className="rounded-full"
                                                    />
                                                    {schedule.name}
                                                </td>
                                                <td className="p-3">{schedule.date}</td>
                                                <td className="p-3">1d,5hr</td>
                                                <td className="p-3">$300</td>
                                                <td className="p-3 hover:underline cursor-pointer">
                                                    <Link href="/dashboard/message">view</Link>
                                                    {/* <Link href={`/dashboard/message/${schedule.id}`}>view</Link> */}
                                                </td>
                                            </>
                                        )}

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {!isLoading && (
                <div className="flex justify-center py-4">
                    <PaginationComponent 
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}
        </div>
    );
};

export default DashBoardCoachList;