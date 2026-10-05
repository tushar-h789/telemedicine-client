"use client";

import React from "react";
import TypeFilterDropdown from "../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";
import ReuseAbleTable from "../_components/_sharedComponent/_reuseable-components/reuseable-table";
import { useFilterPagination } from "../_components/_sharedComponent/_reuseable-components/useFilterPagination";
import authApi from "@/src/redux/features/auth/authApi";
import Image from "next/image";
import timeModifier from "@/lib/timeModifier";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";
import dateModifier from "@/lib/dateModifier";

export default function CoachList() {
  const { data: coachData, isLoading: isLoadings } =
    authApi.useGetUserHiredCoachesQuery(undefined);

  const hiredCoachDataList = coachData?.coachesList || [];

  const allClientDataList = hiredCoachDataList;

  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  //   const [showTypeFilter, setShowTypeFilter] = React.useState(false);
  //   const [selectedType, setSelectedType] = React.useState("All types");
  //     const [currentPage, setCurrentPage] = React.useState(1);

  const types = [
    "All types",
    "Life Coach",
    "Nutrition Coach",
    "Wellness Coach",
    "Financial Coach",
  ];

  const {
    currentItems,
    currentPage,
    totalPages,
    setCurrentPage,
    selectedType,
    setSelectedType,
    showTypeFilter,
    setShowTypeFilter,
    typeFilterRef,
  } = useFilterPagination(allClientDataList, types, "category");

  const tableHeader = [
    "No",
    "Order Id",
    "Coach Profile",
    "Types",
    "Hired Date",
    "Appointment Date",
    "Appointment Time",
  ];

  const tableRowDataRenderers:TableRowRenderer<CoachRow>[] = [
    (_, index: number) => index + 1,
    (item) => <div className="truncate max-w-[12ch] mx-auto"><span>{item?.orderId}</span></div>,
    (item) => (
      <div className="flex items-center gap-3">
        <Image
          src={`${imageUrl}/storage/avatar/${encodeURIComponent(item?.avater)}`}
          alt={item?.name || "Coach"}
          width={100}
          height={100}
          className="rounded-full w-[30px] h-[30px] object-cover"
          crossOrigin="anonymous"
        />
        {item.name}
      </div>
    ),
    (item) => (
      <div className="text-sm font-medium px-2 py-2 w-full  rounded-full bg-[#ECF8F0CC] text-[#548885]">
        {item?.category}
      </div>
    ),
    (item) => item?.hiredDate?.date,
    (item) => item?.type?.toLowerCase() === "one time" ? dateModifier(item?.appointmentDate): dateModifier(item?.subscription_details[0]?.startDate),
    (item) => timeModifier(item?.appointmentTime),
  ];

  return (
    <div>
      <div className="bg-white  p-6 rounded-lg">
        <TypeFilterDropdown
          types={types}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          showDropdown={showTypeFilter}
          setShowDropdown={setShowTypeFilter}
          dropdownRef={typeFilterRef}
          isLoading={isLoadings}
          header="Coaches List"
        />
        <ReuseAbleTable
          allClientDataList={allClientDataList}
          isLoadings={isLoadings}
          currentItems={currentItems}
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          tableHeader={tableHeader}
          tableRowDataRenderers={tableRowDataRenderers}
        />
      </div>
    </div>
  );
}
