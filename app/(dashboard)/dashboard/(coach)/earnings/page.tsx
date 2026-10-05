"use client";
import React from "react";
import { Separator } from "@/components/ui/separator";
import { useFilterPagination } from "../../_components/_sharedComponent/_reuseable-components/useFilterPagination";
import ReuseAbleTable from "../../_components/_sharedComponent/_reuseable-components/reuseable-table";
import coachAllTransection from "@/src/redux/features/coach-api/coachAllTransection";
import TypeFilterDropdown from "../../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";
import Link from "next/link";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";
import authApi from "@/src/redux/features/auth/authApi";

// TypeScript interfaces for our data
interface SectionItem {
  title: string;
  value: string;
  subtitle?: string;
  payments?: number;
}

interface EarningsSection {
  title: string;
  items: SectionItem[];
  showButton?: boolean;
  showManageLink?: boolean;
}

const EarningsPage = () => {

  const {data:userData} = authApi.useMeQuery(undefined)
  // Sample data matching the screenshot
  const earningsSections: EarningsSection[] = [
    {
      title: "Available funds",
      items: [
        {
          title: "Balance available for use",
          value: `$ ${userData?.data?.totalbalance}`,
        },
        {
          title: "Withdrawn to date:",
          value: "US $ -",
        },
      ],
      showButton: true,
      showManageLink: true,
    },
    {
      title: "Future payments",
      items: [
        // {
        //   title: "Payments being cleared",
        //   value: "US$612.00",
        //   payments: 13,
        // },
        {
          title: "Payments for active orders",
          value: "US $-",
          payments: 6,
        },
      ],
    },
    {
      title: "Earnings & expenses",
      items: [
        {
          title: "Earnings to date",
          value: "US -$",
          payments: 13,
        },
        // {
        //   title: "Expenses to date",
        //   value: "US$612.00",
        //   payments: 6,
        // },
      ],
    },
  ];

  const { data: allClientData, isLoading: isLoadings } =
    coachAllTransection.useCoachTransectionQuery(undefined);

  const allClientDataList = allClientData;
  // const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  //   const [showTypeFilter, setShowTypeFilter] = React.useState(false);
  //   const [selectedType, setSelectedType] = React.useState("All types");
  //     const [currentPage, setCurrentPage] = React.useState(1);

  const types = ["All types", "Payment", "Subscription", "Refund"];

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
  } = useFilterPagination(allClientDataList, types, "type");

  const tableHeader = [
    "Date",
    "Appoint Id",
    "Name",
    "Description",
    "Type",
    "Status",
    "Price",
    // "Payment History",
  ];

  const tableRowDataRenderers:TableRowRenderer<CoachRow>[] = [
    () => "data will be update",
    (item) => item?.appointment_id,
    (item) => (
      <div className="flex items-center gap-3">
        {/* <Image
          src={`${imageUrl}/storage/avatar/${encodeURIComponent(item?.avatar)}`}
          alt={item.name}
          width={100}
          height={100}
          className="rounded-full w-[30px] h-[30px] object-cover"
          crossOrigin="anonymous"
        /> */}
        {item.name} will update
      </div>
    ),
    (item) => item?.description,
    (item) => <span className={`${item?.type.toLowerCase() === "refund" ? "text-red-500" :""}`} >{item?.type}</span>,
    (item) => item?.status,
    (item) => (
      <span
        className={`${
          item?.type.toLowerCase() === "refund"
            ? "text-red-500"
            : "text-[#004d49]"
        } font-semibold`}
      >
        {item?.type.toLowerCase() === "refund"
          ? `-$${item?.amount}`
          : `$${item?.amount}`}
      </span>
    ),
    ,
    // () => <a href="">view</a>,
  ];

  return (
    <div className="">
      <h1 className="text-[#004D49] text-2xl md:text-[32px] leading-[130%] dmSerif mb-6">
        Earnings
      </h1>

      {/* Navigation tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <a
              href="#"
              className="border-b-2 border-[#004D49] py-4 px-1 text-sm font-medium text-[#004D49]"
            >
              Overview
            </a>
          </nav>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white">
        {earningsSections.map((section, index) => (
          <div key={index} className="border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-black text-lg font-medium">
                {section.title}
              </h2>
            </div>

            <div className="p-6">
              {section.items.map((item, itemIndex) => (
                <React.Fragment key={itemIndex}>
                  {itemIndex > 0 && <Separator className="my-6" />}
                  <div className="mb-4">
                    <p className="text-base text-[#1E1E1E] font-medium leading-[160%]">
                      {item.title}
                    </p>
                    <p className="text-2xl text-[#1E1E1E] dmSerif leading-[150%] my-2">
                      {item.value}
                    </p>
                    {item.payments && (
                      <p className="text-base leading-[160%] text-[#1E1E1E99]">
                        {item.payments} payments
                      </p>
                    )}
                  </div>
                </React.Fragment>
              ))}

              {section.showButton && (
                <div className="mt-6">
                  <Link href="/dashboard/withdraw"  className="bg-[#004D49] px-5 py-[10px] cursor-pointer hover:bg-[#003d3a] text-white">
                    Withdraw balance
                  </Link>
                </div>
              )}

              {section.showManageLink && (
                <p className="text-sm text-[#1E1E1E] mt-4 cursor-pointer hover:underline">
                  Manage payout methods
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white mt-10 p-6 rounded-lg">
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
    </div>
  );
};

export default EarningsPage;
