"use client";

import React, { useState, useEffect } from "react";

import { Calendar } from "@/components/ui/calendar";
import HeaderCardComponent from "@/app/(dashboard)/dashboard/_components/_sharedComponent/HeaderCardComponent";
import cardData from "@/app/(dashboard)/dashboard/_home/_homeData/homeData";
// import HomeChart from '../../_home/HomeChart';
import UpcomingAppointments from "../../_home/_appointmentCard/AppointMentCardComponent";

import { isSameDay, format } from "date-fns";
import authApi from "@/src/redux/features/auth/authApi";
import CoachList from "../../coach-list/page";

const UserDashboard = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const [tooltip, setTooltip] = useState<string | null>(null);

  const { data,isLoading } = authApi.useGetUserHiredCoachesQuery(
    undefined);

  useEffect(() => {
    if (isLoading) console.log("Fetching hired coaches...");
    else console.log("Got coaches:", data);
  }, [isLoading, data]);

  const apiDates = data?.appointmentsDate || [];

  const appointmentDates = apiDates.map((dateStr) => new Date(dateStr));

  // useEffect(() => {
  //   // Simulate loading delay
  //   setTimeout(() => {
  //     setIsLoading(false);
  //   }, 1500);
  // }, []);

  const nowDate = new Date();

  const isAppointmentDay = (day: Date) =>
    appointmentDates.some((apptDate) => isSameDay(day, apptDate)); //selected day appointment day or not

  const getAppointmentOnDay = (day: Date) =>
    appointmentDates.find((appt) => isSameDay(appt, day));

  const isUpcomingAppointmentDay = (day: Date) =>
    appointmentDates.some(
      (apptDate) => isSameDay(day, apptDate) && apptDate >= nowDate
    ); //selected day upcocming or now
  const isPastAppointmentDay = (date: Date) =>
    appointmentDates.some((app) => isSameDay(app, date) && app < nowDate);

  const handleDayClick = (day: Date) => {
    setDate(day);
    const appointment = getAppointmentOnDay(day);

    if (!appointment) {
      setTooltip(null);
      return;
    }

    const formatted = format(appointment, "MMMM d, yyyy 'at' hh:mm a");

    if (isPastAppointmentDay(day)) {
      setTooltip(`You had an appointment on ${formatted}`);
    } else if (isUpcomingAppointmentDay(day)) {
      setTooltip(`You have an appointment on ${formatted}`);
    }
  };

  return (
    <div>
      <header>
        {isLoading ? (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white p-6 rounded-[12px] animate-pulse"
              >
                <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-300 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <HeaderCardComponent cardData={cardData} />
        )}
      </header>

      <div className="mt-5 grid grid-cols-12 gap-4">
        {/* Hired Coaches and Upcoming Appointments */}
        <div className="flex lg:flex-row flex-col h-full gap-5 lg:col-span-8 col-span-12 order-2 lg:order-1">
          <div className="w-full h-full ">
            {isLoading ? (
              <div className="bg-white p-6 rounded-[12px]">
                <div className="h-6 bg-gray-300 w-1/4 rounded mb-4 animate-pulse"></div>
                <div className="space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="h-16 bg-gray-300 rounded animate-pulse"
                    ></div>
                  ))}
                </div>
              </div>
            ) : (
              // <DashBoardCoachList title="Hired Coaches" />
              <CoachList />
            )}
          </div>
        </div>
        {/* Chart and Calendar */}
        <div className="flex lg:flex-col sm:flex-row  flex-col w-full gap-5 lg:col-span-4 col-span-12 order-1 lg:order-2">
          {/* Chart */}
          {/* <div className="bg-white rounded-[12px] lg:w-[69%] lg:pt-[20px] md:pt-[16px] pt-5 lg:px-[20px] md:px-[16px] px-5 order-2 lg:order-1">
              {isLoading ? (
                <div className="h-[300px] bg-gray-300 animate-pulse rounded"></div>
              ) : (
                <HomeChart />
               
              )}
            </div> */}

          {/* Calendar */}
          <div className="bg-white rounded-[12px] w-full">
            {isLoading ? (
              <div className="h-[300px] bg-gray-300 animate-pulse rounded"></div>
            ) : (
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="p-4"
                showOutsideDays={true}
                onDayClick={handleDayClick}
                modifiers={{
                  appointment: isAppointmentDay,
                  pastAppointment: isPastAppointmentDay,
                }}
                modifiersClassNames={{
                  appointment: `has-appointment`,
                  pastAppointment: "past-appointment",
                }}
              />
            )}
            {tooltip && (
              <div
                className={`mt-2 text-sm px-4 py-2 rounded shadow ${
                  tooltip.includes("had")
                    ? "bg-gray-400 border border-gray text-white"
                    : "bg-green-100 border border-green-400 text-green-700"
                }`}
              >
                {tooltip}
              </div>
            )}
          </div>
          {/* Upcoming Appointments */}
          <div className="bg-white rounded-[12px] mt-4 p-5 w-full">
            {isLoading ? (
              <div>
                <div className="h-6 bg-gray-300 w-3/4 rounded mb-4 animate-pulse"></div>
                <div className="space-y-3">
                  {[1, 2].map((item) => (
                    <div
                      key={item}
                      className="h-20 bg-gray-300 rounded animate-pulse"
                    ></div>
                  ))}
                </div>
              </div>
            ) : (
              <UpcomingAppointments />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
