"use client";

import React from "react";

import Image from "next/image";
import PaginationComponent from "@/app/components/shared/Pagination";
import authApi from "@/src/redux/features/auth/authApi";

const DashboardhiredCoachList = () => {
  const [showTypeFilter, setShowTypeFilter] = React.useState(false);
  const [selectedType, setSelectedType] = React.useState("All types");
  const [currentPage, setCurrentPage] = React.useState(1);
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const { data: coachData, isLoading: isLoadings } =
    authApi.useGetUserHiredCoachesQuery(undefined);

  const hiredCoachDataList = coachData?.coachesList || [];

  const filteredSchedules = React.useMemo(() => {
    let filtered = hiredCoachDataList;

    if (selectedType !== "All types") {
      filtered = filtered.filter(
        (schedule) =>
          schedule.category?.toUpperCase() === selectedType.toUpperCase()
      );
    }

    return filtered;
  }, [selectedType, hiredCoachDataList]);

  // const types = React.useMemo(() => {
  //     const uniqueTypes = Array.from(new Set(consumerData?.customerlist?.map(schedule => schedule.status))) as string[];
  //     return ["All types", ...uniqueTypes];
  // }, [consumerData]);

  const types = [
    "All types",
    "Life Coach",
    "Nutrition Coach",
    "Wellness Coach",
    "Financial Coach",
  ];

  // pagination logic
  const itemsPerPage = 10;

  const totalPages = Math.ceil(filteredSchedules.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredSchedules.slice(startIndex, endIndex);

  const typeFilterRef = React.useRef<HTMLDivElement>(null);

  // Add click outside handler
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        typeFilterRef.current &&
        !typeFilterRef.current.contains(event.target as Node)
      ) {
        setShowTypeFilter(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function formatTime(value: string): string {
    const isTimeFormat = /^\d{2}:\d{2}$/.test(value); // Matches "HH:mm" format

    if (!isTimeFormat) {
      return value; // e.g., "Discuss with customer"
    }

    const [hour, minute] = value.split(":").map(Number);
    const date = new Date();
    date.setHours(hour, minute);

    return date.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }

  return (
    <div className=" bg-[#ffffff] h-full rounded-[12px]">
      <div className="rounded-[12px] p-[18px]  ">
        <div className="flex justify-between">
          <h2 className="text-2xl dmSerif font-normal leading-[150%] text-[#004D49]">
            Coaches List
          </h2>
          {isLoadings ? (
            <div className="w-32 h-10 bg-gray-300 rounded animate-pulse"></div>
          ) : (
            <div className="relative" ref={typeFilterRef}>
              <button
                onClick={() => setShowTypeFilter(!showTypeFilter)}
                className="flex items-center cursor-pointer inter font-normal text-[#19203166] text-sm  gap-2 px-4 py-2 border border-[#19203166] rounded-md bg-[#F9FAFB] shadow-sm hover:bg-gray-100"
              >
                {/* <LucideSettings2 className="w-5 h-5" /> */}
                {selectedType}
              </button>
              {showTypeFilter && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-[#E5E7EB] rounded-md shadow-lg z-10">
                  {types.map((type, index) => (
                    <button
                      key={`${type}-${index}`}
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

        <div className="mt-4  overflow-x-auto custom-scrollbar pb-8">
          {isLoadings ? (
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
            <table className="min-w-[860px] w-full border-collapse">
              <thead>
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
                    Types{" "}
                  </th>
                  <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    Hired Date
                  </th>
                  <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    Appointment Date
                  </th>
                  <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    Appointment Time
                  </th>
                  {/* <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Time Left</th> */}
                </tr>
              </thead>
              <tbody>
                {currentItems?.length === 0 ? (
                  <tr className="">
                    <td
                      colSpan={10}
                      className="text-center py-6 text-sm text-gray-400 border-t"
                    >
                      You have no Appointment
                    </td>
                  </tr>
                ) : (
                  currentItems.map((coach, index) => (
                    <tr
                      key={index}
                      className=" text-gray-800 inter font-normal text-[14px]"
                    >
                      <td className="p-3 inter font-bold">{index + 1}</td>
                      <td className="p-3 truncate max-w-[10ch]">
                        {coach.coachId}
                      </td>
                      <td className="p-3 flex items-center gap-3">
                        <Image
                          src={`${imageUrl}/storage/avatar/${coach?.avater}`}
                          alt={coach.name}
                          width={100}
                          height={100}
                          className="rounded-full w-[30px] h-[30px] object-cover"
                          crossOrigin="anonymous"
                        />
                        {coach.name}
                      </td>
                      <td className=" ">
                        <span className="text-sm font-medium px-2 py-2 rounded-full bg-[#ECF8F0CC] text-[#548885]">
                          {coach.category}
                        </span>
                      </td>
                      <td className="p-3">{coach.hiredDate.date}</td>
                      <td className="p-3 ">
                        {coach?.appointmentDate?.split("T")[0]}
                      </td>
                      <td className="p-3">
                        {formatTime(coach?.appointmentTime)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {!isLoadings && (
        <div
          className={`flex justify-center py-4 ${
            hiredCoachDataList?.length >= 10 ? "block" : "hidden"
          } `}
        >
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

export default DashboardhiredCoachList;
