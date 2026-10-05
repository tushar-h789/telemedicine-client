"use client";
import authApi from "@/src/redux/features/auth/authApi";
import coachDashboarConsumerApi from "@/src/redux/features/coach-api/consumerApi";
import React, { useState } from "react";
import { useFilterPagination } from "../../_components/_sharedComponent/_reuseable-components/useFilterPagination";
import Image from "next/image";
import TypeFilterDropdown from "../../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";
import ReuseAbleTable from "../../_components/_sharedComponent/_reuseable-components/reuseable-table";
import dateModifier from "@/lib/dateModifier";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";
import AppointmentStatusButton from "../one-time/_component/AppointmentStatusButtonCoach";
import makeScheduleComplete from "@/src/redux/features/coach-api/makeScheduleComplete";
// import AppointmentRefundButtonUser from "../one-time/_component/AppointmentStatusButtonUser";
// import userRefundApi from "@/src/redux/features/user-refund-api/userRefundApi";

const SubscriptionPage = () => {
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;
  const [openApproval, setOpenApproval] = useState<string | null>(null);

  const { data: userData, refetch: refetechMe } = authApi.useMeQuery(undefined);
  const userType = userData?.data?.type;

  const isUser = userType === "user";
  const isCoach = userType === "coach";

  const {
    data: coachData,
    // isLoading: isCoachLoading,
    // refetch: refetchUser,
  } = authApi.useGetUserHiredCoachesQuery(undefined, {
    skip: userType !== "user",
  });

  const {
    data: consumerData,
    isLoading: isConsumerLoading,
    refetch: refetechCoach,
  } = coachDashboarConsumerApi.useGetCoachDashboardConsumerQuery(undefined, {
    skip: userType !== "coach",
  });

  //   const allClientDataList = consumerData?.customerlist;
  let relevantData = null;

  if (isUser) {
    relevantData =
      coachData?.coachesList?.filter(
        (customer) => customer?.type?.toLowerCase() === "subscription"
      ) || [];
  } else if (isCoach) {
    relevantData =
      consumerData?.customerlist?.filter(
        (customer) => customer?.ServiceType?.toLowerCase() === "subscription"
      ) || [];
  }

  const [makeComplete] = makeScheduleComplete.useScheduleCompleteMutation();
  // const [refundClaim] = userRefundApi.useRefundClaimMutation();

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
  } = useFilterPagination(relevantData, types, "status");

  console.log(currentItems, "currentItems");

  const tableHeader = [
    "No",
    "Order Id",
    isCoach ? "Consumer Profile" : "Coach Profile",
    "Service Type",
    "Status",
    "Hired Date",
    "Appointment Start",
    "Appointment End",
    "Price",
   isCoach && "Action",
    // "Appointment Time",
  ];

  const tableRowDataRenderers: TableRowRenderer<CoachRow>[] = [
    (_, index: number) => index + 1,
    (item) => item?.orderId,
    (item) => (
      <div className="flex items-center justify-center gap-3">
        <Image
          src={`${imageUrl}/storage/avatar/${encodeURIComponent(
            isCoach ? item?.customer_avatar : item?.avater
          )}`}
          alt={isCoach ? item?.customer_name : item?.name || "profile picture"}
          width={100}
          height={100}
          className="rounded-full w-[30px] h-[30px] object-cover"
          crossOrigin="anonymous"
        />
        {isCoach ? item?.customer_name : item?.name}
      </div>
    ),
    (item) => (isCoach ? item?.ServiceType : item?.type),
    (item) => item?.status,
    (item) => item?.hiredDate?.date,
    (item) => dateModifier(item?.subscription_details[0]?.startDate),
    (item) => dateModifier(item?.subscription_details[0]?.endDate),
    (item) => `$${isCoach ? item?.price : item?.services[0]?.price} `,
    (item) =>
      isCoach && (
        <AppointmentStatusButton
          key={item?.["orderId"]}
          item={item}
          setOpenApproval={setOpenApproval}
          openApproval={openApproval}
          refetechMe={refetechMe}
          refetechCoach={refetechCoach}
          makeComplete={makeComplete}
        />
      ) 
      // : (
      //   <AppointmentRefundButtonUser
      //     key={item?.["orderId"]}
      //     item={item}
      //     setOpenApproval={setOpenApproval}
      //     openApproval={openApproval}
      //     refetechMe={refetechMe}
      //     refetchUser={refetchUser}
      //     refundClaim={refundClaim}
      //   />
      // ),
  ];

  return (
    <div className="bg-white p-5 rounded-[12px]">
      <TypeFilterDropdown
        types={types}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        showDropdown={showTypeFilter}
        setShowDropdown={setShowTypeFilter}
        dropdownRef={typeFilterRef}
        isLoading={isConsumerLoading}
        header="Schedule"
      />
      <ReuseAbleTable
        allClientDataList={relevantData}
        isLoadings={isConsumerLoading}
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

export default SubscriptionPage;
