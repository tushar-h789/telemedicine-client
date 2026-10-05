"use client";
import React from "react";
import TypeFilterDropdown from "../../../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";
import Image from "next/image";
import { FiEye } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useFilterPagination } from "../../../_components/_sharedComponent/_reuseable-components/useFilterPagination";
import adminCoachApi from "@/src/redux/features/admin-api/adminCoachApi";
import ReuseAbleTable from "../../../_components/_sharedComponent/_reuseable-components/reuseable-table";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { RiEditLine } from "react-icons/ri";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";

const AllCoachPage = () => {
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const { data: allCoachData, isLoading: isLoadings } =
    adminCoachApi.useAdminAllCoachQuery(undefined);

  const allClientDataList = allCoachData;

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
    "Coach Id",
    "Coach Profile",
    "Services",
    "Bio",
    "Pricing",
    "Coach Status",
    "Action",
  ];

  const router = useRouter();

  const handleSeeProfile = (id) => {
    router.push(`/dashboard/coach-profile-details/${id}`);
  };

  const tableRowDataRenderers: TableRowRenderer<CoachRow>[] = [
    (_, index: number) => index + 1,
    (item) => item?.id,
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
    (item) => item?.categories[0],
    (item) => {
      return item.bio ? (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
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
    (item) => `$${item?.min_price} - $${item?.max_price}`,
    (item) => (
      <span
        className={`py-[6px] text-sm px-3 rounded-full
                      ${
                        item?.approved_at === "pending"
                          ? "text-[#F9C80E] bg-[#F9C80E1A]"
                          : item?.approved_at === "approved"
                          ? "text-[#548885] bg-[#ECF8F0CC]"
                          : "text-[#EB3D4D] bg-[#EB3D4D1A]"
                      }
                    `}
      >
        {item?.approved_at}
      </span>
    ),
    (item) => (
      <div className="flex items-center justify-center gap-1 ">
        <button
          onClick={() => handleSeeProfile(item?.id)}
          className="bg-[#2B7F75] cursor-pointer w-6 h-6  flex items-center justify-center text-white rounded-md"
        >
          {" "}
          <FiEye />{" "}
        </button>
        <button
          onClick={() => handleSeeProfile(item?.id)}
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
        header="All Coach"
      />
      {/* <TableDataAllCoach  /> */}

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

export default AllCoachPage;
