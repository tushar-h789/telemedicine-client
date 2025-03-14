"use client";

import React, { useEffect, useMemo, useState } from "react";

import { FaEllipsisV } from "react-icons/fa";
import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";
import PaginationComponent from "@/app/components/shared/Pagination";
import UserListFilters from "./components/filters";
import {
  coachesData,
  consumersData,
  ConsumerData,
  CoachData,
} from "./components/userData";

type ReportSchedule =
  | ConsumerData
  | (CoachData & {
      profileType: string;
    });

const CommonUserList = ({ report }: { report?: boolean }) => {
  // Add loading state
  const [isLoading, setIsLoading] = useState(true);

  // Move state declarations to the top
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [selectedReport, setSelectedReport] = useState<ReportSchedule | null>(
    null
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [showMonths, setShowMonths] = useState(false);
  const [selectedConsumerMonth, setSelectedConsumerMonth] =
    useState("All consumers");
  const [selectedCoachMonth, setSelectedCoachMonth] = useState("All coaches");
  const [listType, setListType] = useState("Consumer List");
  const [showListDropdown, setShowListDropdown] = useState(false);
  const itemsPerPage = 5;
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const [openPopupId, setOpenPopupId] = useState<string | null>(null);
  const [hiddenConsumerItems, setHiddenConsumerItems] = useState<string[]>([]);
  const [hiddenCoachItems, setHiddenCoachItems] = useState<string[]>([]);

  // Separate states for consumer and coach lists
  const [consumerItems, setConsumerItems] = useState(consumersData);
  const [coachItems, setCoachItems] = useState(coachesData);

  // Get current items based on list type
  const items = useMemo(() => {
    return listType === "Consumer List" ? consumerItems : coachItems;
  }, [listType, consumerItems, coachItems]);

  // Update filteredItems to use the appropriate selected month
  const filteredItems = useMemo(() => {
    const currentSelectedMonth =
      listType === "Consumer List" ? selectedConsumerMonth : selectedCoachMonth;

    if (
      currentSelectedMonth === "All consumers" ||
      currentSelectedMonth === "All coaches" ||
      currentSelectedMonth === "All"
    ) {
      return items;
    }

    return items.filter((item) => {
      const itemDate = new Date(item.date);
      const itemMonth = itemDate.toLocaleString("en-US", { month: "long" });
      return itemMonth === currentSelectedMonth;
    });
  }, [listType, selectedConsumerMonth, selectedCoachMonth, items]);

  // Pagination calculations
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  // Add new state for delete confirmation
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  // Update handleDelete to show confirmation first
  const handleDeleteClick = (id: string) => {
    setItemToDelete(id);
    setShowDeleteConfirm(true);
    setOpenPopupId(null);
  };

  // Actual delete function
  const confirmDelete = () => {
    if (itemToDelete) {
      if (listType === "Consumer List") {
        setConsumerItems((prev) =>
          prev.filter((item) => item.id !== itemToDelete)
        );
      } else {
        setCoachItems((prev) =>
          prev.filter((item) => item.id !== itemToDelete)
        );
      }
    }
    setShowDeleteConfirm(false);
    setItemToDelete(null);
  };

  // Function to handle item hiding
  const handleHide = (id: string) => {
    if (listType === "Consumer List") {
      setHiddenConsumerItems([...hiddenConsumerItems, id]);
    } else {
      setHiddenCoachItems([...hiddenCoachItems, id]);
    }
    setOpenPopupId(null);
  };

  // Update visibleItems to use the appropriate hidden items array
  const visibleItems = currentItems.filter((item) => {
    if (listType === "Consumer List") {
      return !hiddenConsumerItems.includes(item.id);
    } else {
      return !hiddenCoachItems.includes(item.id);
    }
  });

  // Now the useEffect can safely access showReportPopup
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      // Close months dropdown if clicking outside
      if (!target.closest(".months-dropdown-container")) {
        setShowMonths(false);
      }

      // Close list type dropdown if clicking outside
      if (!target.closest(".list-dropdown-container")) {
        setShowListDropdown(false);
      }

      // Close action popup if clicking outside
      if (!target.closest(".text-gray-500")) {
        setOpenPopupId(null);
      }

      // Close report popup if clicking outside the modal content
      if (showReportPopup && !target.closest(".report-popup-content")) {
        const modalOverlay = target.closest(".modal-overlay");
        if (modalOverlay) {
          setShowReportPopup(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showReportPopup]);

  // Add new function to handle report view
  const handleViewReport = (schedule: ReportSchedule) => {
    setSelectedReport(schedule);
    setShowReportPopup(true);
  };

  // Simulate loading when list type changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [listType]);

  return (
    <div>
      <div className=" bg-[#ffffff] rounded-[12px]">
        <div className="rounded-[12px] p-[18px]  ">
          <div className="flex justify-between">
            <div className="relative list-dropdown-container">
              <h2
                onClick={() => setShowListDropdown(!showListDropdown)}
                className="cursor-pointer text-2xl flex items-center gap-2 dmSerif font-normal leading-[150%] text-[#004D49]"
              >
                {listType}
                <span
                  className={`transition-transform duration-200 ${
                    showListDropdown ? "rotate-180" : ""
                  }`}
                >
                  <IoIosArrowDown />
                </span>
              </h2>
              {showListDropdown && (
                <div className="absolute left-0 mt-1 w-48 bg-white border border-[#E5E7EB] rounded-md shadow-lg z-20">
                  <button
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => {
                      setListType("Consumer List");
                      setShowListDropdown(false);
                    }}
                  >
                    Consumer List
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => {
                      setListType("Coach List");
                      setShowListDropdown(false);
                    }}
                  >
                    Coach List
                  </button>
                </div>
              )}
            </div>
            <UserListFilters
              showMonths={showMonths}
              setShowMonths={setShowMonths}
              selectedMonth={
                listType === "Consumer List"
                  ? selectedConsumerMonth
                  : selectedCoachMonth
              }
              setSelectedMonth={
                listType === "Consumer List"
                  ? setSelectedConsumerMonth
                  : setSelectedCoachMonth
              }
              listType={listType}
              months={months}
            />
          </div>

          {/* Table Container */}
          <div className="mt-4  overflow-x-auto">
            <table className="min-w-[1200px] xl:min-w-full border-collapse">
              <thead>
                {listType === "Coach List" && !report && (
                  <tr className="text-left ">
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      No
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Order Id
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Coach Profile
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Designation
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Joining Date
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Service No.
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Earn
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Location
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      More
                    </th>
                  </tr>
                )}
                {listType === "Consumer List" && !report && (
                  <tr className="text-left ">
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      No
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Order Id
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Consumer Profile
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Start Date
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Assigned Coach
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Service No.
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Cost
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Location
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      More
                    </th>
                  </tr>
                )}
                {report && (
                  <tr className="text-left ">
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      No
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Id Code
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Profile
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Profile Type
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Location
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Report Date
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      Action
                    </th>
                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                      More
                    </th>
                  </tr>
                )}
              </thead>
              <tbody>
                {isLoading
                  ? // Loading skeleton rows
                    Array(5)
                      .fill(0)
                      .map((_, index) => (
                        <tr key={`skeleton-${index}`}>
                          {Array(9)
                            .fill(0)
                            .map((_, cellIndex) => (
                              <td key={`cell-${cellIndex}`} className="p-3">
                                <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                              </td>
                            ))}
                        </tr>
                      ))
                  : visibleItems.map((schedule) => (
                      <tr
                        key={schedule.id}
                        className="text-gray-800 inter font-normal text-[14px]"
                      >
                        {listType === "Coach List" && !report && (
                          <>
                            <td className="p-3 inter font-bold">
                              {schedule.id}
                            </td>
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
                            <td className="p-3">
                              {(schedule as CoachData).type}
                            </td>
                            <td className="p-3">
                              {(schedule as CoachData).date}
                            </td>
                            <td className="p-3">
                              {(schedule as CoachData).serviceNo}
                            </td>
                            <td className="p-3">
                              {(schedule as CoachData).cost}
                            </td>
                            <td className="p-3">
                              {(schedule as CoachData).location}
                            </td>
                            <td className="p-3 text-gray-500 cursor-pointer relative">
                              <div
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenPopupId(
                                    openPopupId === schedule.id
                                      ? null
                                      : schedule.id
                                  );
                                }}
                              >
                                <FaEllipsisV />
                              </div>

                              {openPopupId === schedule.id && (
                                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-30">
                                  <button
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleHide(schedule.id);
                                    }}
                                  >
                                    <span>Hide Content</span>
                                  </button>
                                  <button
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteClick(schedule.id);
                                    }}
                                  >
                                    <span>Delete</span>
                                  </button>
                                </div>
                              )}
                            </td>
                          </>
                        )}

                        {listType === "Consumer List" && !report && (
                          <>
                            <td className="p-3 inter font-bold">
                              {schedule.id}
                            </td>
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
                            <td className="p-3">
                              {(schedule as ConsumerData).date}
                            </td>
                            <td className="p-3">
                              {(schedule as ConsumerData).assignedCoach}
                            </td>
                            <td className="p-3">
                              {(schedule as ConsumerData).serviceNo}
                            </td>
                            <td className="p-3">
                              {(schedule as ConsumerData).cost}
                            </td>
                            <td className="p-3">{schedule.location}</td>
                            <td className="p-3 text-gray-500 cursor-pointer relative">
                              <div
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenPopupId(
                                    openPopupId === schedule.id
                                      ? null
                                      : schedule.id
                                  );
                                }}
                              >
                                <FaEllipsisV />
                              </div>

                              {openPopupId === schedule.id && (
                                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-30">
                                  <button
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleHide(schedule.id);
                                    }}
                                  >
                                    <span>Hide Content</span>
                                  </button>
                                  <button
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteClick(schedule.id);
                                    }}
                                  >
                                    <span>Delete</span>
                                  </button>
                                </div>
                              )}
                            </td>
                          </>
                        )}
                        {report && (
                          <>
                            <td className="p-3 inter font-bold">
                              {schedule.id}
                            </td>
                            <td className="p-3">{schedule.orderId}</td>
                            <td className="p-3 flex items-center gap-3">
                              <Image
                                src={schedule.profile}
                                alt="Profile"
                                width={30}
                                height={30}
                                className="rounded-full"
                              />
                              {schedule.name}
                            </td>
                            <td className="p-3">
                              {
                                (schedule as { profileType: string })
                                  .profileType
                              }
                            </td>
                            <td className="p-3">{schedule.location}</td>
                            <td className="p-3">{schedule.date}</td>
                            <td className="p-3">
                              <button
                                onClick={() => handleViewReport(schedule)}
                                className="px-6 py-[10px] border inter rounded-[4px] text-[#004D49] border-[#004D49] hover:bg-[#004D49] hover:text-white transition"
                              >
                                View Report
                              </button>
                            </td>
                            <td className="p-3 text-gray-500 cursor-pointer relative">
                              <div
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenPopupId(
                                    openPopupId === schedule.id
                                      ? null
                                      : schedule.id
                                  );
                                }}
                              >
                                <FaEllipsisV />
                              </div>

                              {openPopupId === schedule.id && (
                                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-30">
                                  <button
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleHide(schedule.id);
                                    }}
                                  >
                                    <span>Hide Content</span>
                                  </button>
                                  <button
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteClick(schedule.id);
                                    }}
                                  >
                                    <span>Delete</span>
                                  </button>
                                </div>
                              )}
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>
        {showReportPopup && selectedReport && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 modal-overlay">
            <div className="bg-white rounded-lg p-6 w-[90%] max-w-2xl report-popup-content">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-[#004D49]">
                  Report Details
                </h2>
                <button
                  onClick={() => setShowReportPopup(false)}
                  className="text-gray-500 hover:text-white bg-[#eef5f4] rounded-full px-2.5 py-1 hover:bg-[#004D49] ease-in duration-200  cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {/* User Info Section */}
                <div className="flex items-center gap-4 border-b pb-4">
                  <Image
                    src={selectedReport.profile}
                    alt={selectedReport.name}
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">
                      {selectedReport.name}
                    </h3>
                    <p className="text-gray-600">
                      {selectedReport.profileType}
                    </p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-50 rounded">
                    <p className="text-sm text-gray-600">ID Code</p>
                    <p className="font-medium">{selectedReport.orderId}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded">
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-medium">{selectedReport.location}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded">
                    <p className="text-sm text-gray-600">Report Date</p>
                    <p className="font-medium">{selectedReport.date}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded">
                    <p className="text-sm text-gray-600">Profile Type</p>
                    <p className="font-medium">{selectedReport.profileType}</p>
                  </div>
                </div>

                {/* Additional Details */}
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Additional Information</h4>
                  <div className="p-4 bg-gray-50 rounded">
                    <p className="text-gray-700">
                      Report details and additional information will be
                      displayed here.
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setShowReportPopup(false)}
                    className="px-6 py-2 border rounded-[4px] text-gray-600 border-gray-300 hover:bg-gray-100 transition"
                  >
                    Close
                  </button>
                  <button className="px-6 py-2 rounded-[4px] bg-[#004D49] text-white hover:bg-[#003d3a] transition">
                    Process Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-[90%] max-w-md">
              <h3 className="text-xl font-semibold mb-4">Confirm Delete</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete this item? This action cannot be
                undone.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-4 py-2 border rounded-[4px] text-gray-600 border-gray-300 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 bg-red-600 text-white rounded-[4px] hover:bg-red-700"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="flex justify-center py-4">
        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default CommonUserList;
