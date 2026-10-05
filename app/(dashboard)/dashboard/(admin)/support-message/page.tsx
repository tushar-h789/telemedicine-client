"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaEllipsisV } from "react-icons/fa";
import { X } from "lucide-react";
import Link from "next/link";

interface Schedule {
  id: string;
  orderId: string;
  profile: string;
  name: string;
  type: string;
  time: string;
  startDate: string;
  endDate: string;
  cost: string;
  status: string;
  message: string;
}

const schedules = [
  {
    id: "01",
    orderId: "#FUP121312424",
    profile: "/Ellipse.png",
    name: "Isagi Yoichi",
    type: "Doctor",
    time: "08:30 am",
    startDate: "15 March 2024",
    endDate: "22 March 2024",
    cost: "$250.00",
    status: "Active",
    message: "Hello, I need help with my appointment scheduling.",
  },
  {
    id: "02",
    orderId: "#ECG121312424",
    profile: "/Ellipse.png",
    name: "Laeonardo Decaprio",
    type: "Nutrition & Diet",
    time: "11:30 am",
    startDate: "18 March 2024",
    endDate: "25 March 2024",
    cost: "$180.00",
    status: "Pending",
    message: "I would like to discuss my diet plan.",
  },
  {
    id: "03",
    orderId: "#FUPECG312424",
    profile: "/Ellipse.png",
    name: "Kaiser Brown",
    type: "Fitness Coach",
    time: "03:30 pm",
    startDate: "20 March 2024",
    endDate: "27 March 2024",
    cost: "$300.00",
    status: "Completed",
    message: "",
  },
  {
    id: "05",
    orderId: "#FUPECG322424",
    profile: "/Ellipse.png",
    name: "Stephanie Nicol",
    type: "Mental Health Coach",
    time: "08:30 pm",
    startDate: "22 March 2024",
    endDate: "29 March 2024",
    cost: "$220.00",
    status: "Active",
    message: "",
  },
  {
    id: "06",
    orderId: "#FUPECG322424",
    profile: "/Ellipse.png",
    name: "Iva Ryan",
    type: "Healthcare Coach",
    time: "10:30 am",
    startDate: "25 March 2024",
    endDate: "01 April 2024",
    cost: "$275.00",
    status: "Pending",
    message: "",
  },
  {
    id: "07",
    orderId: "#FUPECG322424",
    profile: "/Ellipse.png",
    name: "Dennis Callis",
    type: "Healthcare Coach",
    time: "10:30 am",
    message: "",
  },
  {
    id: "08",
    orderId: "#FUPECG322424",
    profile: "/Ellipse.png",
    name: "Frances Swann",
    type: "Healthcare Coach",
    time: "10:30 am",
    message: "",
  },
];

// Add order details type
interface OrderDetails {
  orderId: string;
  userName: string;
  coachName: string;
  coachDesignation: string;
  startDate: string;
  endDate: string;
  cost: string;
  status: string;
}

export default function SupportMessage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  // Get unique profile types from schedules
  const profileTypes = Array.from(
    new Set(schedules.map((schedule) => schedule.type))
  );

  // Filter schedules based on selected type
  const filteredSchedules = selectedFilter
    ? schedules.filter((schedule) => schedule.type === selectedFilter)
    : schedules;

  const handleOrderClick = async (schedule: Schedule) => {
    setShowModal(true); // First show the modal
    setIsLoading(true); // Then start loading

    try {
      // Simulate API call with delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const orderDetails = {
        orderId: schedule.orderId,
        userName: schedule.name,
        coachName: getCoachName(schedule.type),
        coachDesignation: schedule.type,
        startDate: schedule.startDate || "N/A",
        endDate: schedule.endDate || "N/A",
        cost: schedule.cost || "N/A",
        status: schedule.status || "N/A",
      };
      setSelectedOrder(orderDetails);
    } catch (error) {
      console.error("Error loading order details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to get coach name based on type
  const getCoachName = (type: string): string => {
    const coachMap = {
      Doctor: "Dr. Sarah Wilson",
      "Nutrition & Diet": "Emma Thompson",
      "Fitness Coach": "Michael Scott",
      "Mental Health Coach": "Dr. Rachel Green",
      "Healthcare Coach": "James Anderson",
    };
    return coachMap[type as keyof typeof coachMap] || "Not Assigned";
  };

  // Add useEffect and ref for handling click outside
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowFilter(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className=" bg-[#ffffff] rounded-[12px]">
      <div className="rounded-[12px] p-[18px]  ">
        <div className="flex justify-between">
          <h2 className="text-2xl dmSerif font-normal leading-9 text-green-900">
            Support Message List
          </h2>
          <div className="relative" ref={dropdownRef}>
            <button
              className="flex items-center gap-2 px-4 py-2 border border-[#F9FAFB] text-[#434343] text-sm font-normal inter cursor-pointer ease-in-out duration-300  rounded-md bg-white shadow-sm hover:bg-gray-100"
              onClick={() => setShowFilter(!showFilter)}
            >
              {selectedFilter || "All Types"}
            </button>

            {showFilter && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                <div className="py-1">
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => {
                      setSelectedFilter(null);
                      setShowFilter(false);
                    }}
                  >
                    All Types
                  </button>
                  {profileTypes.map((type) => (
                    <button
                      key={type}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        setSelectedFilter(type);
                        setShowFilter(false);
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Table Container */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left ">
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                  No
                </th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                  Order Id
                </th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                  Profile
                </th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                  {" "}
                  Profile Type
                </th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                  Message Time
                </th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                  Meeting
                </th>
                <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                  More
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredSchedules.map((schedule) => (
                <tr
                  key={schedule.id}
                  className=" text-gray-800 inter font-normal text-[14px]"
                >
                  <td className="p-3 inter font-bold">{schedule.id}</td>
                  <td className="p-3">{schedule.orderId}</td>
                  <td className="p-3 flex items-center gap-3">
                    <Image
                      src={schedule.profile}
                      alt={schedule.name}
                      width={100}
                      height={100}
                      className="rounded-full w-[30px] h-[30px] object-cover"
                    />
                    {schedule.name}
                  </td>
                  <td className="p-3">{schedule.type}</td>
                  <td className="p-3">{schedule.time}</td>
                  <td className="p-3">
                    <Link
                      // href={`/dashboard/support-message/${schedule.id}`}
                      href={`/dashboard/message`}
                      className="px-6 py-[10px] border inter rounded-[4px] text-[#004D49] border-[#004D49] hover:bg-[#004D49] hover:text-white transition cursor-pointer "
                    >
                      Support Message
                    </Link>
                  </td>
                  <td className="p-3 text-gray-500 cursor-pointer">
                    <FaEllipsisV
                      onClick={() => handleOrderClick(schedule as Schedule)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal with Original Design and Dynamic Data */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
          onClick={() => {
            setShowModal(false);
            setSelectedOrder(null); // Reset selected order when closing
            setIsLoading(false); // Reset loading state when closing
          }}
        >
          <div
            className="bg-white rounded-lg p-6 w-[400px]"
            onClick={(e) => e.stopPropagation()}
          >
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-40">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-[#004D49] border-t-transparent"></div>
                <p className="mt-4 text-gray-600">Loading order details...</p>
              </div>
            ) : selectedOrder ? (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold">Order Details</h3>
                  <X
                    className="cursor-pointer"
                    onClick={() => setShowModal(false)}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      Order Id:
                    </span>
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      {selectedOrder.orderId}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      User Name:
                    </span>
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      {selectedOrder.userName}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      Coach Name:
                    </span>
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      {selectedOrder.coachName}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      Coach Designation:
                    </span>
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      {selectedOrder.coachDesignation}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      Start Date:
                    </span>
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      {selectedOrder.startDate}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      End Date:
                    </span>
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      {selectedOrder.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      Cost:
                    </span>
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      {selectedOrder.cost}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      Status:
                    </span>
                    <span className="inter text-[14px] font-normal text-[#434343]">
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex justify-center items-center h-40">
                <p className="text-gray-600">No order details available</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
