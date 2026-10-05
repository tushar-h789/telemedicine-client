"use client";

import React from "react";
import {
  useGetCoachDetailsQuery,
} from "@/src/redux/api/allCoachApi";
import authApi from "@/src/redux/features/auth/authApi";
import CoachPlan from "@/app/(client)/profile-details/_components/coach-plan";

const SubscriptionPlanPage = () => {
  // const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;
  // const [visibleEditButtonId, setVisibleEditButtonId] = useState<string | null>(
  //   null
  // );
  // const [openEditButton, setOpenEditButton] = useState<string | null>(null);

  const { data: userData } = authApi.useMeQuery(undefined);
  const id = userData?.data?.id;
  const { data: coachDetails } = useGetCoachDetailsQuery(id);

  const coachs = coachDetails?.data?.filter((coach) => coach?.schedules[0]?.frequency.toUpperCase() === "MONTHLY");
  console.log(coachs,"ggg");

  // const handleVisibleButton = (id: string) => {
  //   setVisibleEditButtonId(id);
  // };

  // const handleMouseLeave = () => {
  //   setVisibleEditButtonId(null);
  // };

  // const handleEditButton = (id: string) => {
  //   setOpenEditButton((prev) => (prev === id ? null : id));
  // };



  return (
    <div className="">
      {/* {coachs?.map((item) => (
        <div
          key={item.id}
          className="bg-white hover:bg-[#F2FFF7] flex flex-col rounded-lg shadow-sm xl:p-6 md:p-4 p-3 hover:shadow-md transition-all"
          onMouseEnter={() => handleVisibleButton(item.id)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="border-b border-[#E6E6E6] xl:pb-5 pb-4 flex items-center justify-between">
            <div>
              <h2 className="font-inter text-lg font-semibold text-[#070707]">
                {item?.service_provider_name}
              </h2>
              <h4 className="mt-4 text-[#070707] xl:text-2xl text-xl font-semibold">
                ${item.price} / Monthly
              </h4>
            </div>
            <div className="relative">
              {visibleEditButtonId === item.id ? (
                <div>
                  <button
                    onClick={() => handleEditButton(item.id)}
                    className="cursor-pointer flex items-center"
                  >
                    {editButton}
                  </button>
                  {openEditButton === item.id && (
                    <div className="absolute top-full right-0 bg-white  rounded shadow p-2 mt-1 z-10">
                      <button className="block w-full text-left text-sm hover:bg-gray-100 px-2 py-1">
                        Edit
                      </button>
                      <button className="block w-full text-left text-sm hover:bg-gray-100 px-2 py-1">
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Image
                  src={img.src}
                  width={100}
                  height={100}
                  alt="profile image"
                  className="w-[50px] h-[50px] object-cover rounded-full"
                />
              )}
            </div>
          </div>

          <div className="border-b border-[#E6E6E6] xl:pb-5 pb-4 xl:mt-4 mt-3">
            <h4 className="font-inter text-lg font-medium text-[#070707]">
              {item.title}
            </h4>
            <p className="mt-4 text-sm text-[#1D1F2C]">{item.description}</p>
          </div>

          <div className="xl:mt-4 mt-3 flex flex-col xl:gap-4 gap-3">
            {item?.features?.map((feature, index) => (
              <div key={index} className="flex gap-3">
                <span>{checkIcon}</span>
                <p className="text-[#1D1F2C] text-sm">{feature}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-1 justify-between items-end mt-8">
            <button
              onClick={handleHireClick}
              className="w-full bg-[#004D49] text-white px-4 py-2 rounded-lg hover:bg-[#004D49]/90"
            >
              Subscribe
            </button>
          </div>
        </div>
      ))} */}

    <div>
    <h2 className="dmSerif text-2xl leading-[120%] text-[#004D49] mb-8">Active Plan</h2>
    </div>
      <div className="grid md:grid-cols-3 lg:gap-6 gap-4 h-full ">
        {coachs?.length === 0 ? (
          <div className="text-center col-span-full py-6 text-sm text-gray-400 border-t">
            Yoou have no Active Plan
          </div>
        ):(
          coachs?.map(
            (coach) =>
                <CoachPlan key={coach.id} coach={coach} />
  
          )
        )}
      </div>
    </div>
  );
};

export default SubscriptionPlanPage;

