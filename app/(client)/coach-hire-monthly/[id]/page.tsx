"use client";
import Loading from "@/app/loading";
import { useGetHireCoachDetailsQuery } from "@/src/redux/api/allCoachApi";
import { useSubscriptionRequestMutation } from "@/src/redux/features/appointment/appointment";
import { useParams, useRouter } from "next/navigation";
import React from "react";

export default function CoachHireMonthly() {
  const router = useRouter();
  const { id } = useParams();
  const { data: coachDetails } = useGetHireCoachDetailsQuery(id);
  const [subscriptionRequest, { isLoading }] = useSubscriptionRequestMutation();
  const coach = coachDetails?.data;

  const schedule = coach?.schedules;
  const totalWeeklySessions = schedule
?.flatMap((schedule: { days_ofweek: string[] }) => schedule.days_ofweek)
    ?.filter(Boolean).length ?? 0;
  const totalMonthlySessions = totalWeeklySessions * 4;

  const handleRequestSubscription = async () => {
    const res = await subscriptionRequest({
      serviceId: coach?.id,
      scheduleId: schedule?.[0]?.id,
      slotId: "slot-1"
    }).unwrap();
    console.log(res)
    if (res.status) {
      router.push("/dashboard/subscription");
    }
  };

  if(isLoading) { 
    <Loading />
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 min-h-screen">
      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          {coach?.service_provider_name}
        </h2>

        <p className="text-gray-700 mb-6">{coach?.descriptions}</p>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            What’s Included
          </h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>
              {totalWeeklySessions} Sessions per week,{" "}
              {totalMonthlySessions} Sessions per month
            </li>
            <li>
              Session Duration{" "}
              <span className="font-bold text-[#004d49]">
                {coach?.duration}
              </span>{" "}
              minutes
            </li>
            <li>Recording system</li>
            <li>Mental Health Tips</li>
          </ul>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xl font-bold text-[#004d49]">{coach?.price}</p>
            <p className="text-sm text-gray-500">Monthly Plan</p>
          </div>
          <button
            onClick={handleRequestSubscription}
            className="bg-[#004d49] hover:bg-[#004d49]/90 hover:brightness-125 text-white font-medium py-2 px-6 rounded-lg transition cursor-pointer duration-300"
          >
            Request Subscription
          </button>
        </div>
      </div>
    </div>
  );
}
