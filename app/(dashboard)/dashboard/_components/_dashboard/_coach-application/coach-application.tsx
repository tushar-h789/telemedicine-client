import React, { useState } from "react";
import { FaEllipsisV } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { useRouter } from "next/navigation";
import adminCoachApi from "@/src/redux/features/admin-api/adminCoachApi";
import Image from "next/image";

import {  Toaster } from "sonner";
import CoachApproveModal from "./CoachApproveModal";

const CoachApplication = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isHidden, setIsHidden] = React.useState(false);

  const {
    data: allCoachData,
    refetch,
  } = adminCoachApi.useAdminAllCoachQuery(undefined);

  const nonApproved = allCoachData?.filter(
    (coach) => coach?.approved_at === "pending"
  );

  const handleToggleVisibility = () => {
    setIsHidden(!isHidden);
    setIsOpen(false); // Close dropdown after clicking
  };

  return (
    <div className="container mx-auto ">
      <div className="flex justify-between items-center  mb-4">
        <h2 className="xl:text-2xl  md:text-lg text-lg text-[#004D49] dmSerif font-normal leading-[150%] ">
          Applications
        </h2>
        <div
          className="relative cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
        >
          <FaEllipsisV className="rotate-90 text-[#D4D4D4]" />
          {isOpen && (
            <div className="cursor-pointer absolute right-0 top-full p-[14px] bg-white rounded-md shadow-lg">
              <button
                onClick={handleToggleVisibility}
                className="cursor-pointer flex w-[151px] justify-center items-center gap-2 text-[#1E1E1E]"
              >
                <span>
                  {isHidden ? (
                    <FaEye className="text-base" />
                  ) : (
                    <FaRegEyeSlash className="text-base" />
                  )}
                </span>
                <span className="text-xs inter leading-[160%]">
                  {isHidden ? "Show Application" : "Hide Application"}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
      {!isHidden && (
        <div className="flex flex-col gap-3">
          {nonApproved?.slice(0, 3)?.map((coach) => (
            <AppointmentCard key={coach?.id} coach={coach} refetch={refetch} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CoachApplication;

const AppointmentCard = ({ coach, refetch }) => {
  const router = useRouter();
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;
  // const [rejection, setRejection] = useState(false);

  const [dialogState, setDialogState] = useState<{
    type: "approve" | "cancel" | null;
    id: string | null;
  }>({ type: null, id: null });

  const latestEducation = coach?.education?.length 
  ? coach.education.reduce((latest, current) => {
      return parseInt(current?.year) > parseInt(latest.year) ? current : latest;
  }) 
  : null;



  return (
    <div
      className="cursor-pointer"
      onClick={() =>
        router.push(`/dashboard/coach-profile-details/${coach?.id}`)
      }
    >
      <div key={coach?.id} className="rounded-lg bg-[#F9FAFB]">
        <div className="flex flex-col p-[10px]">
          <div className="flex flex-col inter gap-4">
            <div className="flex gap-4">
              <div className="">
                <Image
                  src={`${imageUrl}/storage/avatar/${coach?.avatar}` || null}
                  alt={coach?.name}
                  width={100}
                  height={100}
                  className="rounded-full w-[80px] h-[80px] object-cover"
                  crossOrigin="anonymous"
                />
              </div>
              <div className="flex flex-col gap-1 w-[90%]">
                <h3 className="text-base  leading-[160%] font-[600] text-[#070707]">
                  {coach?.name}
                </h3>
                <p className="text-sm text-[#777980]">{coach?.categories[0]}</p>
                <p className="text-sm text-[#777980]">
                  Qualification: {latestEducation?.title}{" "}
                </p>
                <p className="text-sm text-[#777980]">
                  College: {latestEducation?.institution}{" "}
                </p>
                <p className="text-sm flex items-center  text-[#777980]">
                  Status: 
                  <span
                    className={`py-1 px-2 ml-2 rounded-full
                      ${
                        coach?.approved_at === "pending"
                          ? "text-[#F9C80E] bg-[#F9C80E1A]"
                          : coach?.approved_at === "approved"
                          ? "text-green-500 bg-green-100"
                          : "text-red-400 bg-red-100"
                      }
                    `}
                  >
                    {coach?.approved_at}
                  </span>
                </p>
                {/* <p className="text-sm text-[#777980]">
                Meeting Time: {meetingTime} Time left: {timeleft}
              </p> */}
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setDialogState({ type: "cancel", id: coach?.id });
                }}
                className="w-full border border-[#EB3D4D] text-[#EB3D4D] hover:bg-[#EB3D4D] hover:text-white inter leading-[160%] font-[500] py-[10px] px-6 rounded-[6px] transition-all cursor-pointer"
              >
                Reject
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setDialogState({ type: "approve", id: coach?.id });
                }}
                className="w-full border-[#004D49] border text-[#004D49] hover:bg-[#004D49] hover:text-white inter leading-[160%] font-[500] py-[10px] px-6 rounded-[6px] transition-all cursor-pointer"
              >
                Approve
              </button>
              <CoachApproveModal dialogState={dialogState} setDialogState={setDialogState} coach={coach} refetch = {refetch} />
           
            </div>
          </div>
        </div>
      </div>
      <Toaster position="top-right" richColors />
    </div>
  );
};
