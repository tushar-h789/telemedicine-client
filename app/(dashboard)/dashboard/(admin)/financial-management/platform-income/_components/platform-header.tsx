"use client"
import HeaderCardComponent from "@/app/(dashboard)/dashboard/_components/_sharedComponent/HeaderCardComponent";
import React from "react";
import adminFinancialApi from "@/src/redux/features/admin-api/adminFinancialApi";

const PlatFormHeader = () => {

    const {data:headerInfo} = adminFinancialApi.useGetAdminPlatFormInfoQuery(undefined)
    console.log(headerInfo,"Dfdf")

const adminCardData = [
    {
        title:"Total Active",
        value:headerInfo?.TotalActive,
    },
    {
        title:"Total Canceled",
        value:headerInfo?.TotalCanceled
    },
    {
        title:"Coach To Paid",
        value:headerInfo?.CoachToPiad
    },
    {
        title:"Total Revenue",
        value:`$${headerInfo?.TotalRevenue}`
    },
]

  return (
    <div>
      <h2 className="text-2xl dmSerif font-normal leading-[150%] text-[#004D49] mb-4">
        Platform Income
      </h2>
      {/* <HeaderCardComponent cardData={adminCardData} arrowIcon={true} /> */}
      <HeaderCardComponent cardData={adminCardData}  />
    </div>
  );
};

export default PlatFormHeader;
