"use client"; // Use this only in Next.js 13+ App Router

import React, { useState, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CalendarIcon } from "lucide-react";
import Image from "next/image";
import { EventClickArg } from "@fullcalendar/core";
import calenderApi from "@/src/redux/features/calender/calenderApi";
import authApi from "@/src/redux/features/auth/authApi";

// Dynamically import FullCalendar to prevent SSR issues
const FullCalendar = dynamic(() => import("@fullcalendar/react"), {
  ssr: false, // Disables server-side rendering
  loading: () => (
    <div className="flex justify-center items-center h-96">
      Loading calendar...
    </div>
  ),
});

// Define the Event type based on backend data structure
type EventType = {
  id: string;
  name: string;
  avatar: string | null;
  timeFrom: string;
  timeTo: string;
  orderId: string;
  subtitle: string | null;
  date: string;
};

export default function CalendarView() {
  const [isLoading, setIsLoading] = useState(true);
  // const [view, setView] = useState("dayGridMonth");
    const view = "dayGridMonth";
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [events, setEvents] = useState<EventType[]>([]);
  const [selectedEvents, setSelectedEvents] = useState<EventType[]>([]);

  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const { data: userData } = authApi.useMeQuery(undefined);
  const isCoach = userData?.data?.type === "coach";

  const { data: calenderData, isLoading: isLoadingData } =
    calenderApi.useCoachCalenderGetQuery(undefined, { skip: !isCoach });

  const { data: userCalenderData } =
    calenderApi.useUserCalenderGetQuery(undefined, { skip: isCoach });

  useEffect(() => {
    const sourceData = isCoach ? calenderData : userCalenderData;

    if (sourceData && Array.isArray(sourceData) && sourceData.length > 0) {
      const formattedEvents = sourceData.map((item: EventType) => ({
        id: item.orderId || "",
        name: item.name || "",
        avatar: item.avatar || null,
        timeFrom: item.timeFrom || "",
        timeTo: item.timeTo || "",
        orderId: item.orderId || "",
        subtitle: item.subtitle || null,
        date: item.date || "",
      }));
      setEvents(formattedEvents);
    }
  }, [isCoach, calenderData, userCalenderData]);

  const openModals = (event: EventClickArg) => {
    const clickedDate = event.event.start?.toISOString().split("T")[0]; // "YYYY-MM-DD"

    if (clickedDate) {
      const matchingEvents = events.filter((e) => e.date.includes(clickedDate));
      setSelectedEvents(matchingEvents);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // setSelectedEvent(null);
  };

  const handleClickOutside = useCallback((event: MouseEvent) => {
    const modal = document.getElementById("modal");
    if (modal && !modal.contains(event.target as Node)) {
      closeModal();
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  const formatEventsForCalendar = () => {
    return events.map((event) => ({
      id: event.id,
      title: event.name,
      start: event.date, // Use the date property directly
      extendedProps: {
        name: event.name,
        subtitle: event.subtitle,
        timeFrom: event.timeFrom,
        timeTo: event.timeTo,
        avatar: event.avatar,
        orderId: event.orderId,
      },
    }));
  };

  const handleLoading = (isLoading: boolean) => {
    setIsLoading(isLoading);
  };

  return (
    <div>
      <div className="flex justify-between items-center gap-4 mb-6 w-full">
        <div className="">
          <div className="flex items-center gap-2">
            <p className="inter text-sm font-normal leading-[22px] text-[#6C7278] flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              All Appointments
            </p>
          </div>
        </div>
        <div></div>
      </div>

      {(isLoading || isLoadingData) && (
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      )}

      <div className={isLoading || isLoadingData ? "hidden" : "overflow-auto"}>
        <div className="min-w-[672px] ">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView={view}
            editable={false}
            selectable={true}
            events={formatEventsForCalendar()}
            headerToolbar={{
              start: "prev,next today",
              center: "title",
              end: "dayGridMonth,timeGridWeek,dayGridDay",
            }}
            height="auto"
            aspectRatio={2.5}
            dayMaxEventRows={1}
            dayMaxEvents={1}
            dayHeaderFormat={{ weekday: "short" }}
            dayCellClassNames=""
            eventClick={(info) => {
              openModals(info);
            }}
            eventContent={(eventInfo) => {
              const { name, timeFrom, timeTo, avatar } =
                eventInfo.event.extendedProps;
              return (
                <div className="flex flex-col items-center justify-center md:mt-5 h-full w-full bg-[#F9FAFB]  text-black text-center  rounded ">
                  <div className="flex justify-center ">
                    {avatar ? (
                      <Image
                        src={`${imageUrl}/storage/avatar/${avatar}`}
                        alt="User Avatar"
                        width={100}
                        height={100}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-xs">{name.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  <span className="inter text-[10px] lg:text-xs font-medium leading-[16px] text-[#A4A4A4] ">
                    <span>
                      {new Date(`1970-01-01T${timeFrom}:00`).toLocaleTimeString(
                        [],
                        { hour: "numeric", minute: "2-digit", hour12: true }
                      )}
                    </span>
                    -
                    <span>
                      {new Date(`1970-01-01T${timeTo}:00`).toLocaleTimeString(
                        [],
                        { hour: "numeric", minute: "2-digit", hour12: true }
                      )}
                    </span>
                  </span>
                  <strong className="inter text-sm font-medium leading-[160%] text-[#1E1E1E] truncate max-w-full">
                    {name}
                  </strong>
                </div>
              );
            }}
            loading={handleLoading}
          />
        </div>

        {/* Modal for displaying event details */}
        {isModalOpen && selectedEvents && (
          <div className="fixed inset-0 bg-black/30  bg-opacity-30 flex items-center justify-center z-50 px-4 2xl:px-0">
            <div
              id="modal"
              className="bg-white p-6 rounded-lg shadow-lg lg:w-[800px] md:w-[80%] w-full"
            >
              <div className="">
                <div className="flex justify-between items-center mb-4">
                  <p className="dmSerif text-2xl  leading-[150%] text-[#070707]">
                    {new Date(selectedEvents[0].date).toLocaleDateString(
                      "en-US",
                      {
                        weekday: "long",
                        // year: "2-digit",
                        // month: "short",
                        // day: "2-digit",
                      }
                    )}
                  </p>
                  <p className="inter text-base leading-[160%] text-[#1E1E1E]">
                    Date:{" "}
                    {new Date(selectedEvents[0].date).toLocaleDateString(
                      "en-US",
                      {
                        year: "2-digit",
                        month: "long",
                        day: "2-digit",
                      }
                    )}
                  </p>
                  {/* <p className="inter text-lg font-semibold">
                  {selectedEvent.timeFrom} - {selectedEvent.timeTo}
                </p> */}
                </div>

                {/* Appointment Table */}
                <div className="bg-white rounded-lg shadow-sm mb-4 max-h-[50vh] overflow-y-auto overflow-x-auto">
                  <div className="border border-[#E9E9EA] rounded-l-[12px] overflow-hidden min-w-[500px]">
                    {/* Table Header */}
                    <div className="grid grid-cols-5 border-b border-[#E9E9EA]">
                      <div className="py-[18px] px-4 col-span-2 font-medium text-[#1E1E1E] bg-[#FAFAFA]  ">
                        Name:
                      </div>
                      <div className="py-[18px] px-4 col-span-1 font-medium text-[#1E1E1E] bg-white">
                        Time
                      </div>
                      <div className="py-[18px] px-4 col-span-2 font-medium text-[#1E1E1E] bg-[#FAFAFA]">
                        Service
                      </div>
                    </div>

                    {/* Table Content */}
                    {selectedEvents.map((event, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-5 border-b border-[#E9E9EA]"
                      >
                        <div className="lg:py-[18px] py-4 lg:px-4 px-3 col-span-2 text-[#1E1E1E] bg-[#FAFAFA] flex gap-2 items-center">
                          <div className="lg:w-10 lg:h-10 w-8 h-8">
                            <Image
                              src={`${imageUrl}/storage/avatar/${event?.avatar}`}
                              alt="User Avatar"
                              width={100}
                              height={100}
                              className="w-full h-full rounded-full object-cover"
                            />
                          </div>
                          <span className="flex-1 lg:text-base text-sm">
                            {event.name}
                          </span>
                        </div>
                        <div className="lg:py-[18px] py-4 lg:px-4 px-3 col-span-1 lg:text-base text-sm flex items-center">
                          {new Date(
                            `1970-01-01T${event.timeFrom}:00`
                          ).toLocaleTimeString([], {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: true,
                          })}
                        </div>
                        <div className="lg:py-[18px] py-4 lg:px-4 px-3 lg:text-base text-sm col-span-2 flex items-center text-[#1E1E1E] bg-[#FAFAFA] truncate ">
                          {event.subtitle || "Mindfulness Meditation..."}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <button
                    onClick={closeModal}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-400 hover:text-white rounded text-gray-800 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
