"use client";

import React, { useState, } from "react";
import HeaderCardComponent from "@/app/(dashboard)/dashboard/_components/_sharedComponent/HeaderCardComponent";
import coachCardData from "@/app/(dashboard)/dashboard/(coach)/coach/coachCardData/coachCardData";
import { Calendar } from "@/components/ui/calendar";
import UpcomingAppointments from "../../_home/_appointmentCard/AppointMentCardComponent";
import IncomeChart from "../../(coach)/coach/ChartComponent/chartComponent";
import DashboardConsumerList from "../_sharedComponent/dashboard-consumerList";
import { isSameDay, format } from "date-fns";
import coachDashboarConsumerApi from "@/src/redux/features/coach-api/consumerApi";
import coachHeaderInfo from "@/src/redux/features/coach-api/coachHeaderinfo";

const CoachDashboard = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [tooltip, setTooltip] = useState<string | null>(null);

  const {data:headerData} = coachHeaderInfo.useGetCoachHeaderInfoQuery(null);

  const { data: consumerData, isLoading: isLoadings } =
    coachDashboarConsumerApi.useGetCoachDashboardConsumerQuery(null);

  const consumerapiDates = consumerData?.appointmentsDate || [];

  const apiDates = consumerapiDates || [];

  const appointmentDates = apiDates.map((dateStr) => new Date(dateStr));

  const isAppointmentDay = (day: Date) =>
    appointmentDates.some((apptDate) => isSameDay(day, apptDate)); //selected day appointment day or not

  const getAppointmentOnDay = (day: Date) =>
    appointmentDates.find((appt) => isSameDay(appt, day));

  const nowDate = new Date();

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
      setTooltip(
        `You had an appointment on ${formatted}`
      );
    } else if (isUpcomingAppointmentDay(day)) {
      setTooltip(
        `You have an appointment on ${formatted}`
      );
    }
  };

coachCardData.forEach(item => {
    if (item.title === "Total Appointment") {
        item.value = headerData?.completeAppointment + headerData?.runningAppointment;
    }
    if (item.title === "Running Appointments") {
        item.value = headerData?.runningAppointment;
    }
    if (item.title === "Complete Appointments") {
        item.value = headerData?.completeAppointment;
    }
    if (item.title === "Total Income") {
        item.value = `$${headerData?.totalEarning}`;  // Assuming you want to show totalEarning in hours
    }
});

  return (
    <div>
      <header>
        {isLoadings ? (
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
          // <HeaderCardComponent cardData={coachCardData} arrowIcon={false} />
          <HeaderCardComponent cardData={coachCardData} />
        )}
      </header>
      <div className=" mt-5">
        {/* Chart and Calendar */}
        <div className=" flex flex-col gap-5 ">
          <div className="flex lg:flex-row flex-col gap-3">
            {/* Chart */}
            <div className="bg-white rounded-[12px] lg:w-[69%] lg:pt-[20px] md:pt-[16px] pt-5  lg:px-[20px] md:px-[16px] px-5 order-2 lg:order-1">
              {isLoadings ? (
                <div className="h-[300px] bg-gray-300 animate-pulse rounded"></div>
              ) : (
                <IncomeChart />
              )}
            </div>

            {/* Calendar */}
            <div className="bg-white rounded-[12px] lg:w-[31%] order-1 lg:order-2">
              {isLoadings ? (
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
          </div>
        </div>

        {/* Hired Coaches and Upcoming Appointments */}
        <div className=" flex lg:flex-row flex-col gap-5">
          <div className="lg:w-[69%] mt-4 ">
            {isLoadings ? (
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
              <DashboardConsumerList />
            )}
          </div>

          {/* Upcoming Appointments */}
          <div className=" flex md:flex-row lg:flex-col flex-col gap-5  mt-4 lg:w-[31%] ">
            {isLoadings ? (
              <>
                <div className="w-full bg-white md:p-5 p-2 rounded-[12px]">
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
                <div className="w-full bg-white md:p-5 p-2 rounded-[12px]">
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
              </>
            ) : (
              <>
                {/* <div className='w-full bg-white md:p-5 p-2 rounded-[12px]'>
                                    <AppointmentRequests />
                                </div> */}
                <div className="w-full rounded-[12px] bg-white md:p-5 p-2">
                  <UpcomingAppointments />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachDashboard;
