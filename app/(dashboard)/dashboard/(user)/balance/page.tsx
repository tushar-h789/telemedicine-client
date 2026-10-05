"use client"
import React from "react";
import TypeFilterDropdown from "../../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";
import ReuseAbleTable from "../../_components/_sharedComponent/_reuseable-components/reuseable-table";
import { useFilterPagination } from "../../_components/_sharedComponent/_reuseable-components/useFilterPagination";
import userAllTransactionApi from "@/src/redux/features/user-api/userAllTransactionApi";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";
import Link from "next/link";
import authApi from "@/src/redux/features/auth/authApi";

const BalancePage = () => {

      const { data: allTransaction, isLoading: isLoadings } =
        userAllTransactionApi.useGetUserAllTransctionQuery(undefined);
        console.log(allTransaction, "allTransaction");

        const {data:userData} = authApi.useMeQuery(undefined)
    
      const allClientDataList = allTransaction;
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
        "Coach",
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
          <div className="flex items-center gap-3 ">
            {/* <Image
              src={`${imageUrl}/storage/avatar/${encodeURIComponent(item?.avatar)}`}
              alt={item.name}
              width={100}
              height={100}
              className="rounded-full w-[30px] h-[30px] object-cover"
              crossOrigin="anonymous"
            /> */}
            {item.name} have to  update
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
    <div className=" p-[18px]">
      <h1 className="text-[#004D49] text-2xl md:text-[32px] leading-[130%] dmSerif ">
        Earnings
      </h1>

      {/* Navigation tabs */}
      <div className="my-4">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <span className="border-b-2 border-[#004D49]  text-sm font-medium text-[#004D49]">
              Overview
            </span>
          </nav>
        </div>
      </div>
      {/* Main content grid */}
      <div>
        <h2 className="md:text-lg text-base font-medium leading-[160%] text-inter text-[#000]">
          Available funds
        </h2>
        <div className="p-6 border flex flex-col justify-between bg-white  border-[#0000001A] rounded-[12px] max-w-[354px] h-[354px] mt-4">
          <div className="flex flex-col gap-2">
            <p className="text-[#1E1E1E] text-base font-medium leading-[160%]">
              Balance available for use
            </p>
            <h2 className="text-[#1E1E1E] dmSerif text-2xl leading-[150%]">
              US-${userData?.data?.totalbalance}
            </h2>
            <p className="text-[#1E1E1E99] text-base leading-[160%] ">
              Withdrawn to date: <br />
              {/* US$32,621.68 */}
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <Link href="/dashboard/withdraw"  className="bg-[#004D49] px-5 py-[10px] cursor-pointer hover:bg-[#003d3a] text-white">
                    Withdraw balance
                  </Link>
            </div>
            <p className="text-[#1E1E1E] text-base leading-[160%]">
              Manage payout methods
            </p>
          </div>
        </div>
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
          header="History"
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

export default BalancePage;
