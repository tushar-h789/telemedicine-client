"use client";

import React from "react";
import { useFilterPagination } from "../../../_components/_sharedComponent/_reuseable-components/useFilterPagination";
import ReuseAbleTable from "../../../_components/_sharedComponent/_reuseable-components/reuseable-table";
import adminCoachApi from "@/src/redux/features/admin-api/adminCoachApi";
import Image from "next/image";
import { FiEye } from "react-icons/fi";
import {
  usePathname,
  useRouter,
} from "next/navigation";
import TypeFilterDropdown from "../../../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";

const PendingApplicationPage = () => {
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const { data: allCoachData, isLoading: isLoadings } =
    adminCoachApi.useAdminAllCoachQuery(undefined);

  const params = usePathname();

  let status = "";

  if (params.includes("pending")) {
    status = "pending";
  } else if (params.includes("suspend")) {
    status = "rejected";
  }

  const nonApproved = allCoachData?.filter(
    (coach) => coach?.approved_at === status
  );

  const allClientDataList = nonApproved;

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
    "No",
    "Coach Name",
    "Created Date",
    "Services",
    "Bio",
    "Status",
    "Action",
  ];

  const router = useRouter();

  const handleSeeProfile = (id) => {
    router.push(`/dashboard/coach-profile-details/${id}`);
  };

  const tableRowDataRenderers: TableRowRenderer<CoachRow>[] = [
    (_, index: number) => index + 1,
    // (item: any) => item?.name,
    (item) => (
      <div className="flex items-center  gap-3">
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
    (item) => item?.created_at,
    (item) => item?.type,
    (item) => {
      return item.bio ? (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild className="flex items-center ">
              <p className="truncate max-w-[14ch] mx-auto">{item?.bio}</p>
            </TooltipTrigger>
            <TooltipContent>
              <p className="bg-black text-white text-center leading-relaxed  tracking-wide px-4 py-2 rounded-lg max-w-[300px] whitespace-normal">
                {item?.bio}
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : (
        "No Bio"
      );
    },
    () => (
      <span
        className={`py-[6px] text-sm px-3 rounded-full ${status === "rejected" ? "text-[#EB3D4D] bg-[#EB3D4D1A]" :"text-[#F9C80E] bg-[#F9C80E1A] " } }`}
      >
        {status}
      </span>
    ),
    (item) => (
      <div className="flex items-center gap-1 justify-center">
        <button
          onClick={() => handleSeeProfile(item?.id)}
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
    <div className="bg-white p-[18px] rounded-md">
      {/* <TableDataPending /> */}
      <TypeFilterDropdown
        types={types}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        showDropdown={showTypeFilter}
        setShowDropdown={setShowTypeFilter}
        dropdownRef={typeFilterRef}
        isLoading={isLoadings}
        header={`${status === "pending" ? "Pending Application":"Suspend Coach" }`}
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

export default PendingApplicationPage;
