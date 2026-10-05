"use client";
import React from "react";

import { useFilterPagination } from "../../../_components/_sharedComponent/_reuseable-components/useFilterPagination";

import Image from "next/image";
import { FiEye } from "react-icons/fi";
import adminClientApi from "@/src/redux/features/admin-api/adminClientApi";
import ReuseAbleTable from "../../../_components/_sharedComponent/_reuseable-components/reuseable-table";
import TypeFilterDropdown from "../../../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";



const CoachPayoutsPage = () => {
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const { data: allClientData, isLoading: isLoadings } =
    adminClientApi.useAdminAllClientQuery(undefined);

  const allClientDataList = allClientData;

  const types = [
    "All types",
    "Ongoing",
    "In Progress",
    "Completed",
    "Confirmed",
    "Cancel",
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
  } = useFilterPagination(allClientDataList, types, "categories");

  const tableHeader = [
    "Session ID",
    "Coach Name",
    "Client Name",
    "Session Date",
    "Total Paid",
    "Platform Fee",
    "Status",
    "Action"
  ];


  const tableRowDataRenderers: TableRowRenderer<CoachRow>[] = [
    (_, index: number) => index + 1,
    // (item: any) => item?.name,
    (item) => (
      <div className="flex items-center gap-3 ">
        <Image
          src={`${imageUrl}/storage/avatar/${encodeURIComponent(item?.avatar)}`}
          alt={item.name}
          width={100}
          height={100}
          className="rounded-full w-[30px] h-[30px] object-cover"
          crossOrigin="anonymous"
        />
        {item.name}
      </div>
    ),
    (item) => item?.total_appointments,
    (item) => item?.total_spent,
    (item) => <p className="truncate max-w-[14ch]">{item?.bio}</p>,
    () => "Pending",
    () => (
      <div className="flex items-center gap-1 justify-center">
        <button
          onClick={() => ""}
          className="bg-[#2B7F75] cursor-pointer w-6 h-6  flex items-center justify-center text-white rounded-md"
        >
          {" "}
          <FiEye />{" "}
        </button>
        {/* <Link
              href="/dashboard/admin-coach-profile"
              className="bg-[#54A6FF] cursor-pointer w-6 h-6 flex items-center justify-center text-white rounded-md"
            >
              <RiEditLine className="w-3 h-3" />
            </Link> */}
      </div>
    ),
  ];

  return (
    <div>
      {/* <TableDataAllClient   /> */}
      <TypeFilterDropdown
        types={types}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        showDropdown={showTypeFilter}
        setShowDropdown={setShowTypeFilter}
        dropdownRef={typeFilterRef}
        isLoading={isLoadings}
        header = "Coach Payouts"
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
  );
};

export default CoachPayoutsPage;
