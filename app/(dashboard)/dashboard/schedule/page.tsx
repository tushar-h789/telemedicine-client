"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaEllipsisV } from "react-icons/fa";
import PaginationComponent from "@/app/components/shared/Pagination";
import { EyeOff } from "lucide-react";

const schedules = [
  {
    id: "01",
    orderId: "#FUP121312424",
    profile: "/Ellipse.png",
    name: "Isagi Yoichi",
    type: "Doctor",
    time: "08:30 am",
    timeLeft: "1 hr left",
  },
  {
    id: "02",
    orderId: "#ECG121312424",
    profile: "/Ellipse.png",
    name: "Laeonardo Decaprio",
    type: "Nutritionist",
    time: "11:30 am",
    timeLeft: "1 hr 2 min",
  },
  {
    id: "03",
    orderId: "#FUPECG312424",
    profile: "/Ellipse.png",
    name: "Kaiser Brown",
    type: "Coach",
    time: "03:30 pm",
    timeLeft: "1 day left",
  },
  {
    id: "04",
    orderId: "#FUPECG322424",
    profile: "/Ellipse.png",
    name: "Stephanie Nicol",
    type: "Psychologist",
    time: "08:30 pm",
    timeLeft: "2 hr left",
  },
  {
    id: "05",
    orderId: "#FUPECG322425",
    profile: "/Ellipse.png",
    name: "Iva Ryan",
    type: "Gym Trainer",
    time: "10:30 am",
    timeLeft: "45 min left",
  },
  {
    id: "06",
    orderId: "#FUPECG322426",
    profile: "/Ellipse.png",
    name: "Dennis Callis",
    type: "Coach",
    time: "09:00 am",
    timeLeft: "30 min left",
  },
  {
    id: "07",
    orderId: "#FUPECG322427",
    profile: "/Ellipse.png",
    name: "Frances Swann",
    type: "Doctor",
    time: "07:30 am",
    timeLeft: "2 hr 15 min",
  },
  {
    id: "08",
    orderId: "#FUPECG322428",
    profile: "/Ellipse.png",
    name: "Brandon Stark",
    type: "Nutritionist",
    time: "12:00 pm",
    timeLeft: "50 min left",
  },
  {
    id: "09",
    orderId: "#FUPECG322429",
    profile: "/Ellipse.png",
    name: "Ethan Walker",
    type: "Coach",
    time: "04:30 pm",
    timeLeft: "3 hr left",
  },
  {
    id: "10",
    orderId: "#FUPECG322430",
    profile: "/Ellipse.png",
    name: "Olivia Carter",
    type: "Psychologist",
    time: "06:30 pm",
    timeLeft: "1 hr left",
  },
  {
    id: "11",
    orderId: "#FUPECG322431",
    profile: "/Ellipse.png",
    name: "Noah Scott",
    type: "Gym Trainer",
    time: "08:00 am",
    timeLeft: "2 hr left",
  },
  {
    id: "12",
    orderId: "#FUPECG322432",
    profile: "/Ellipse.png",
    name: "Sophia Mitchell",
    type: "Doctor",
    time: "09:30 am",
    timeLeft: "1 hr 10 min",
  },
  {
    id: "13",
    orderId: "#FUPECG322433",
    profile: "/Ellipse.png",
    name: "Mason Hill",
    type: "Coach",
    time: "11:00 am",
    timeLeft: "2 hr left",
  },
  {
    id: "14",
    orderId: "#FUPECG322434",
    profile: "/Ellipse.png",
    name: "Isabella White",
    type: "Nutritionist",
    time: "02:00 pm",
    timeLeft: "1 hr 45 min",
  },
  {
    id: "15",
    orderId: "#FUPECG322435",
    profile: "/Ellipse.png",
    name: "Liam Taylor",
    type: "Psychologist",
    time: "05:00 pm",
    timeLeft: "2 hr 30 min",
  },
  {
    id: "16",
    orderId: "#FUPECG322436",
    profile: "/Ellipse.png",
    name: "Emma Harris",
    type: "Gym Trainer",
    time: "07:00 pm",
    timeLeft: "50 min left",
  },
  {
    id: "17",
    orderId: "#FUPECG322437",
    profile: "/Ellipse.png",
    name: "Lucas Robinson",
    type: "Doctor",
    time: "08:45 am",
    timeLeft: "1 hr left",
  },
  {
    id: "18",
    orderId: "#FUPECG322438",
    profile: "/Ellipse.png",
    name: "Mia Martinez",
    type: "Coach",
    time: "10:15 am",
    timeLeft: "40 min left",
  },
  {
    id: "19",
    orderId: "#FUPECG322439",
    profile: "/Ellipse.png",
    name: "Benjamin Adams",
    type: "Nutritionist",
    time: "12:45 pm",
    timeLeft: "1 hr 20 min",
  },
  {
    id: "20",
    orderId: "#FUPECG322440",
    profile: "/Ellipse.png",
    name: "Ava Lewis",
    type: "Psychologist",
    time: "03:00 pm",
    timeLeft: "1 hr left",
  },
  {
    id: "21",
    orderId: "#FUPECG322441",
    profile: "/Ellipse.png",
    name: "Henry Clark",
    type: "Gym Trainer",
    time: "06:15 am",
    timeLeft: "3 hr left",
  },
  {
    id: "22",
    orderId: "#FUPECG322442",
    profile: "/Ellipse.png",
    name: "Charlotte Allen",
    type: "Doctor",
    time: "07:45 am",
    timeLeft: "2 hr left",
  },
  {
    id: "23",
    orderId: "#FUPECG322443",
    profile: "/Ellipse.png",
    name: "William Young",
    type: "Coach",
    time: "09:15 am",
    timeLeft: "1 hr left",
  },
  {
    id: "24",
    orderId: "#FUPECG322444",
    profile: "/Ellipse.png",
    name: "Ella King",
    type: "Nutritionist",
    time: "11:45 am",
    timeLeft: "50 min left",
  },
  {
    id: "25",
    orderId: "#FUPECG322445",
    profile: "/Ellipse.png",
    name: "James Wright",
    type: "Psychologist",
    time: "02:30 pm",
    timeLeft: "1 hr left",
  }
];


// Update the filter options to coach types
const coachTypes = [
  "All Schedule",
  "Doctor",
  "Coach",
  "Nutritionist",
  "Gym Trainer",
  "Psychologist"
];

export default function ScheduleList() {
  const [activePopupId, setActivePopupId] = useState<string | null>(null);
  const [hiddenRows, setHiddenRows] = useState<string[]>([]);
  const [activeMeetingId, setActiveMeetingId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All Schedule");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Add useEffect to handle outside clicks for both popups and filter dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.popup-container') && !target.closest('.meeting-popup')) {
        setActivePopupId(null);
        setActiveMeetingId(null);
      }
      // Add filter dropdown outside click handling
      if (!target.closest('.filter-dropdown')) {
        setShowFilters(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleHideRow = (id: string) => {
    setHiddenRows([...hiddenRows, id]);
    setActivePopupId(null);
  };

  // Update filtered schedules logic to exclude hidden rows
  const filteredSchedules = schedules.filter(schedule => {
    if (selectedFilter === "All Schedule") {
      return !hiddenRows.includes(schedule.id);
    }
    return schedule.type === selectedFilter && !hiddenRows.includes(schedule.id);
  });

  // Calculate pagination values
  const totalPages = Math.ceil(filteredSchedules.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSchedules = filteredSchedules.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className=" bg-[#ffffff] rounded-[12px]">
      <div className="rounded-[12px] p-[18px]  ">
      <div className="flex justify-between">
      <h2 className="text-2xl dmSerif font-normal leading-9 text-green-900">
        Schedule List
      </h2>
      <div className="relative filter-dropdown">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 border border-[#19203166] rounded-md bg-[#F9FAFB] shadow-sm hover:bg-gray-100 cursor-pointer inter font-normal text-[#19203166] text-sm  "
        >
          {/* <LucideSettings2 className="w-5 h-5" /> */}
          {selectedFilter}
        </button>
        
        {showFilters && (
          <div className="absolute right-0 mt-1 w-48 max-h-[300px] overflow-y-auto bg-white border border-gray-200 rounded-md shadow-lg z-20">
            {coachTypes.map((type) => (
              <button
                key={type}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => {
                  setSelectedFilter(type);
                  setShowFilters(false);
                }}
              >
                {type}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
      

        {/* Table Container */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left ">
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Order Id</th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Coach Profile</th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Coach Type</th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Meeting Time</th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Time Left</th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Meeting</th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">More</th>
              </tr>
            </thead>
            <tbody>
              {currentSchedules.map((schedule) => (
                <tr key={schedule.id} className=" text-gray-800 inter font-normal text-[14px]">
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
                  <td className="p-3">{schedule.time}</td>
                  <td className="p-3">{schedule.timeLeft}</td>
                  <td className="p-3 relative">
                    <button 
                      className="px-6 py-[10px] border inter rounded-[4px] text-[#004D49] border-[#004D49] hover:bg-[#004D49] hover:text-white transition cursor-pointer"
                      onClick={() => setActiveMeetingId(activeMeetingId === schedule.id ? null : schedule.id)}
                    >
                      Join Meeting
                    </button>
                    {activeMeetingId === schedule.id && (
                      <div className="meeting-popup absolute left-0 mt-2 bg-white w-[200px] p-4 rounded-md shadow-lg z-10 border border-gray-200">
                        <a 
                          href="/dashboard/audio-call" 
                          // href={`/dashboard/audio-call/${schedule.id}`}
                          className="block text-sm text-gray-800 hover:bg-gray-100 p-2 rounded mb-2 cursor-pointer"
                        >
                          Audio Call
                        </a>
                        <a 
                          href="/dashboard/video-call" 
                          // href={`/dashboard/video-call/${schedule.id}`}
                          className="block text-sm text-gray-800 hover:bg-gray-100 p-2 rounded cursor-pointer"
                        >
                          Video Call
                        </a>
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-gray-500 cursor-pointer relative popup-container"
                    onClick={() => setActivePopupId(activePopupId === schedule.id ? null : schedule.id)}
                  >
                    <FaEllipsisV />
                    {activePopupId === schedule.id && (
                      <div className="absolute right-20 top-6 mt-2 bg-white w-[200px] p-4 rounded-md shadow-lg z-10 border border-gray-200">
                        <p 
                          className="text-sm text-gray-800 flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-2 rounded"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleHideRow(schedule.id);
                          }}
                        >
                          <EyeOff className="w-5 h-5" />
                          Hide Condition
                        </p>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              
            </tbody>
          </table>
        </div>

        {/* Add Pagination */}
        <div className="mt-4 flex justify-end">
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>

  );
}
