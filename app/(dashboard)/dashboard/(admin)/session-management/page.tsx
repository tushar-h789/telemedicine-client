"use client"
import React from "react";
import TypeFilterDropdown from "../../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";
import { useFilterPagination } from "../../_components/_sharedComponent/_reuseable-components/useFilterPagination";
import Image from "next/image";
import { FiEye } from "react-icons/fi";
import { RiEditLine } from "react-icons/ri";
import ReuseAbleTable from "../../_components/_sharedComponent/_reuseable-components/reuseable-table";
import adminSessionApi from "@/src/redux/features/admin-api/adminSeassionApi";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";


const SessionManagementPage = () => {
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const { data: allApointmentData, isLoading: isLoadings } =
    adminSessionApi.useAllSessionQuery(undefined);

  const allClientDataList = allApointmentData;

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
    "Session Id",
    "Coach Profile",
    "Client Profile",
    // "Hired Date",
    "Time",
    "Session Type",
    "Progress",
    "Action",
  ];



  // const handleSeeProfile = (id) => {
  //   router.push(`/dashboard/coach-profile-details/${id}`);
  // };

  const tableRowDataRenderers:TableRowRenderer<CoachRow>[] = [
    (item) => item?.id,
    // (item: any, index: number) => item?.id,
    (item) => <div className="flex items-center gap-3 justify-center">
        <Image
          src={`${imageUrl}/storage/avatar/${encodeURIComponent(item?.service?.user?.avatar)}`}
          alt={item?.service?.user?.name || "profile image"}
          width={100}
          height={100}
          className="rounded-full w-[30px] h-[30px] object-cover"
          crossOrigin="anonymous"
        />
        {item?.service?.user?.name}
      </div>,
    (item) => (
      <div className="flex items-center gap-3 justify-center">
        <Image
          src={`${imageUrl}/storage/avatar/${encodeURIComponent(item?.user?.avatar)}`}
          alt={item?.user?.name || "profile picture"}
          width={100}
          height={100}
          className="rounded-full w-[30px] h-[30px] object-cover"
          crossOrigin="anonymous"
        />
        {item?.user?.name}
      </div>
    ),
    // () => "",
    (item) => item?.slot?.start_time,
    (item) => item?.type,
    (item) => item?.status,
    () => (
      <div className="flex items-center gap-1 justify-center">
        <button
        //   onClick={() => handleSeeProfile(item?.id)}
          className="bg-[#2B7F75] cursor-pointer w-6 h-6  flex items-center justify-center text-white rounded-md"
        >
          {" "}
          <FiEye />{" "}
        </button>
        <button
        //   onClick={() => handleSeeProfile(item?.id)}
          className="bg-[#54A6FF] cursor-pointer w-6 h-6 flex items-center justify-center text-white rounded-md"
        >
          <RiEditLine className="w-3 h-3" />
        </button>
      </div>
    ),
  ];

  return (
    <div className="bg-white p-4 rounded-lg">
      <TypeFilterDropdown
        types={types}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        showDropdown={showTypeFilter}
        setShowDropdown={setShowTypeFilter}
        dropdownRef={typeFilterRef}
        isLoading={isLoadings}
        header="All Session"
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

export default SessionManagementPage;
