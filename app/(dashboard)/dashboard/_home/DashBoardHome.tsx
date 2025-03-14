"use client";

import React from "react";

// import HomeChart from "./HomeChart";
import UpcomingAppointments from "./_appointmentCard/AppointMentCardComponent";
import { Calendar } from "@/components/ui/calendar";
import DashBoardCoachList from "@/app/(dashboard)/dashboard/_components/_sharedComponent/DashBoardCoachList";
import HeaderCardComponent from "@/app/(dashboard)/dashboard/_components/_sharedComponent/HeaderCardComponent";
import cardData from "@/app/(dashboard)/dashboard/_home/_homeData/homeData";

const DashBoardHome = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div>
      <header>
        <HeaderCardComponent cardData={cardData} arrowIcon={false} />
      </header>

      <div className=" mt-5">
        {/* Chart and Calendar */}
        <div className=" flex flex-col gap-5 ">
          <div className="flex lg:flex-row flex-col gap-3">
            {/* Chart */}
            <div className="bg-white rounded-[12px] lg:w-[69%] lg:pt-[20px] md:pt-[16px] pt-5  lg:px-[20px] md:px-[16px] px-5 order-2 lg:order-1">
              {/* <HomeChart /> */}
            </div>

            {/* Calendar */}
            <div className="bg-white rounded-[12px] lg:w-[31%] order-1 lg:order-2">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                // Pass the disabled prop
                className=""
                showOutsideDays={true}
                onDayClick={(date) => console.log(date)}
              />
            </div>
          </div>
        </div>

        {/* Hired Coaches and Upcoming Appointments */}
        <div className=" flex lg:flex-row flex-col gap-5">
          <div className="lg:w-[69%] mt-4 ">
            <DashBoardCoachList title="Hired Coaches"></DashBoardCoachList>
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white rounded-[12px] mt-4 p-5 lg:w-[31%] ">
            <UpcomingAppointments></UpcomingAppointments>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashBoardHome;
