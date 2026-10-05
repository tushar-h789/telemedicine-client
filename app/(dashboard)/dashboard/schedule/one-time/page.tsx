"use client";
import React, { useEffect, useState } from "react";
import TypeFilterDropdown from "../../_components/_sharedComponent/_reuseable-components/typefilter-dropdown";
import { useFilterPagination } from "../../_components/_sharedComponent/_reuseable-components/useFilterPagination";
import authApi from "@/src/redux/features/auth/authApi";
import coachDashboarConsumerApi from "@/src/redux/features/coach-api/consumerApi";
import Image from "next/image";
import ReuseAbleTable from "../../_components/_sharedComponent/_reuseable-components/reuseable-table";
import makeScheduleComplete from "@/src/redux/features/coach-api/makeScheduleComplete";
import AppointmentStatusButton from "./_component/AppointmentStatusButtonCoach";

import userRefundApi from "@/src/redux/features/user-refund-api/userRefundApi";
import dateModifier from "@/lib/dateModifier";
import timeModifier from "@/lib/timeModifier";
import { CoachRow, TableRowRenderer } from "@/src/types/TableRowTypes";
import AppointmentRefundButtonUser from "./_component/AppointmentStatusButtonUser";
import { useWebRTC } from "@/src/hooks/use-webrtc";
import { useDispatch, useSelector } from "react-redux";
import { setCallType } from "@/src/redux/features/call/callSlice";


import { FiPhone, FiVideo, FiMessageCircle } from "react-icons/fi"; // Add this import
import {
  setCallActive,
  setCallUser,
} from "@/src/redux/features/call/callSlice";
import AudioCall from "@/app/components/shared/call/audio-call";

import { RootState } from "@/src/redux/store";


const OneTimeSchedulePage = () => {
  const { isCallActive, user: callUser } = useSelector(
    (state: RootState) => state.call
  );


  const dispatch = useDispatch();
  const callType = useSelector((state: RootState) => state.call.callType);

  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;
  const [openApproval, setOpenApproval] = useState<string | null>(null);

  const { data: userData, refetch: refetechMe } = authApi.useMeQuery(undefined);
  const userType = userData?.data?.type;

  const isUser = userType === "user";
  const isCoach = userType === "coach";

  const { data: coachData, refetch: refetchUser } =
    authApi.useGetUserHiredCoachesQuery(undefined, {
      skip: userType !== "user",
    });

  const {
    data: consumerData,
    isLoading: isConsumerLoading,
    refetch: refetechCoach,
  } = coachDashboarConsumerApi.useGetCoachDashboardConsumerQuery(undefined, {
    skip: userType !== "coach",
  });

  let relevantData = null;

  if (isUser) {
    relevantData =
      coachData?.coachesList?.filter(
        (customer) => customer?.type?.toLowerCase() === "one time"
      ) || [];
  } else if (isCoach) {
    relevantData =
      consumerData?.customerlist?.filter(
        (customer) => customer?.ServiceType?.toLowerCase() === "one time"
      ) || [];
  }

  const [makeComplete] = makeScheduleComplete.useScheduleCompleteMutation();
  const [refundClaim] = userRefundApi.useRefundClaimMutation();

  const types = [
    "All types",
    "Ongoing",
    "In Progress",
    "Completed",
    "Confirmed",
    "Cancelled",
    "Pending",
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

  const tableHeader = [
    "No",
    "Order Id",
    isCoach ? "Consumer Profile" : "Coach Profile",
    "Service Type",
    "Status",
    "Hired Date",
    "Appointment Date",
    "Appointment Time",
    "Time Left",
    "Price",
    "Action",
    "Meet",
  ];

  const {
    connectSocket,
    initiateCall,
  } = useWebRTC();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      connectSocket(token);
    }
  }, [connectSocket]);

  // After data fetching
  // console.log("Raw consumerData:", consumerData);

  // After filtering
  // console.log("Filtered relevantData:", relevantData);

  // After pagination
  // console.log("Paginated currentItems:", currentItems);

  // initiateCall("cmaddxf860000ua4kr1twoscd", "video", currentItems[0]?.orderId);

  //here is turnery operator to use some condition like if user is coach then show customer name and if user is consumer then show coach name like this some more condition with status and appointment date etc

  const tableRowDataRenderers: TableRowRenderer<CoachRow>[] = [
    (_, index: number) => index + 1,
    (item) => item?.orderId,
    (item) => (
      <div className="flex items-center  gap-3">
        <Image
          src={
            isCoach ? item?.customer_avatar : item?.avater}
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
    (item) => dateModifier(item?.appointmentDate),
    (item) => timeModifier(item?.appointmentTime),
    (item) => item?.timeleft?.replace(" remaining", ""),
    (item) =>
      isCoach ? (
        <span>${item?.price}</span>
      ) : (
        <span>${item?.services[0]?.price}</span>
      ),
    (item) =>
      isCoach ? (
        <AppointmentStatusButton
          key={item?.["orderId"]}
          item={item}
          setOpenApproval={setOpenApproval}
          openApproval={openApproval}
          refetechMe={refetechMe}
          refetechCoach={refetechCoach}
          makeComplete={makeComplete}
        />
      ) : (
        <AppointmentRefundButtonUser
          key={item?.["orderId"]}
          item={item}
          setOpenApproval={setOpenApproval}
          openApproval={openApproval}
          refetechMe={refetechMe}
          refetchUser={refetchUser}
          refundClaim={refundClaim}
        />
      ),

    // Added Meet button renderer
    (item) => (
      <MeetButton
        item={item}
        isCoach={isCoach}
        onCall={initiateCall}
        setCallType={(type) => dispatch(setCallType(type))}
      />
    ),
  ];

  // // 3. Handle accepting an incoming call
  // const handleAcceptCall = () => {
  //   if (incomingCallData) {
  //     acceptCall(incomingCallData);
  //   }
  // };

  // 4. Handle rejecting an incoming call
  // const handleRejectCall = () => {
  //   if (incomingCallData) {
  //     rejectCall(incomingCallData);
  //   }
  // };

  // 5. Show call interface if call is active
  if (isCallActive && callUser) {
    return <AudioCall/>;
  }

  return (
    <div className="bg-white  p-5 rounded-lg">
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

      {/* Incoming Call Modal */}
      {/* <IncomingCallModal
        isOpen={!!incomingCallData}
        callData={incomingCallData}
        onAccept={handleAcceptCall}
        onReject={handleRejectCall}
      /> */}
    </div>
  );
};

export default OneTimeSchedulePage;

// MeetButton Component
const MeetButton: React.FC<{
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  item: any;
  isCoach: boolean;
  onCall: (id: string, type: string, orderId: string) => void;
  setCallType: (type: "audio" | "video") => void;
}> = ({ item, isCoach, onCall, setCallType }) => {
  // console.log("item", item);
  const dispatch = useDispatch();
  const [showTooltip, setShowTooltip] = useState(false);
  const [dropdownLeft, setDropdownLeft] = useState(false);
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    setShowTooltip(!showTooltip);
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const spaceRight = window.innerWidth - rect.right;
      setDropdownLeft(spaceRight < 200);
    }
  };

  const callId = isCoach ? item?.customer_id : item?.coachId;

  return (
    <div>
      <div className="relative">
        <button
          ref={buttonRef}
          onClick={handleClick}
          className="text-blue-600 hover:text-blue-800 px-3 py-1 rounded-md border border-blue-600 hover:bg-blue-50"
        >
          View
        </button>
        {showTooltip && (
          <div
            className={`absolute z-10 mt-1 w-38 bg-white rounded-md shadow-lg border border-gray-200
            ${dropdownLeft ? "right-full mr-1" : "left-0"}`}
          >
            <div className="flex justify-around py-1">
              <button
                onClick={async () => {
                  setCallType("audio");
                  setShowTooltip(false);
                  try {
                    await onCall(callId, "audio", item?.orderId); // Wait for call to succeed
                    dispatch(setCallUser(item));
                    dispatch(setCallActive(true));
                  } catch (err) {
                    // No need to dispatch here, already handled in useWebRTC
                    console.log("Meet Button Error", err);
                  }
                }}
                title="Audio Call"
              >
                <FiPhone size={14} />
                <span className="text-xs mt-0.5">Audio</span>
              </button>
              <button
                className="flex flex-col items-center px-1 py-1 text-blue-600 hover:text-blue-800"
                onClick={async () => {
                  setCallType("video");
                  setShowTooltip(false);
                  try {
                    await onCall(callId, "video", item?.orderId); // Wait for call to succeed
                    dispatch(setCallUser(item));
                    dispatch(setCallActive(true));
                  } catch (err) {
                    // No need to dispatch here, already handled in useWebRTC
                    console.log("Meet Button Error", err);
                  }
                }}
                title="Video Call"
              >
                <FiVideo size={14} />
                <span className="text-xs mt-0.5">Video</span>
              </button>
            </div>
            <button
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
              onClick={() => setShowTooltip(false)}
            >
              <FiMessageCircle className="mr-2" size={14} />
              Chat
            </button>
          </div>
        )}
      </div>
      {/* <Toaster richColors position="top-right"/> */}
    </div>
  );
};
