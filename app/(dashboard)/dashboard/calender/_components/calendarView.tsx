"use client"; // Use this only in Next.js 13+ App Router

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import avatarOne from "@/public/img/calender/avater-1.png";
import avatarTwo from "@/public/img/calender/avater-4.png";
import avatarThree from "@/public/img/calender/avater-3.png";
// import avatarFour from "@/public/img/calender/avater-2.png";
import { CalendarIcon } from "lucide-react";
import Image from "next/image";
import { EventClickArg } from "@fullcalendar/core";

// Dynamically import FullCalendar to prevent SSR issues
const FullCalendar = dynamic(() => import("@fullcalendar/react"), {
  ssr: false, // Disables server-side rendering
  loading: () => (
    <div className="flex justify-center items-center h-96">
      Loading calendar...
    </div>
  ),
});

// Define the Event type
type EventType = {
  id: string;
  name: string;
  avatar: string;
  timeFrom: string;
  timeTo: string;
  title: string;
  subTitle: string;
  date: string;
};

export default function CalendarView() {
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState("dayGridMonth"); // State for the current view
  console.log("setView", setView);

  const [allEvents] = useState([
    // Store all events in a separate state
    {
      id: "1",
      name: "Jenny Wilson",
      avatar: avatarOne,
      timeFrom: "10:00 Am",
      timeTo: "11:00 Am",
      title: "Jenny Wilson",
      subTitle: "Medicine Specialist",
      date: "2025-03-10",
    },
    {
      id: "2",
      name: "Courtney Henry",
      avatar: avatarTwo,
      timeFrom: "12:00 Am",
      timeTo: "1:00 Am",
      title: "Courtney Henry",
      subTitle: "Esther Howard ",
      date: "2025-03-15",
    },
    {
      id: "3",
      name: "Esther Howard",
      avatar: avatarThree,
      timeFrom: "1:00 Am",
      timeTo: "2:00 Am",
      title: "Esther Howard",
      subTitle: "Courtney Henry",
      date: "2025-03-18",
    },
    {
      id: "4",
      name: "Jenny Wilson",
      avatar: avatarThree,
      timeFrom: "3:00 Am",
      timeTo: "4:00 Am",
      title: "Jenny Wilson",
      subTitle: "Jenny Wilson",
      date: "2025-03-14",
    },
    {
      id: "5",
      name: "Courtney Henry",
      avatar: avatarOne,
      timeFrom: "5:00 Am",
      timeTo: "6:00 Am",
      title: "Devon Lane",
      subTitle: "Devon Lane",
      date: "2025-03-05",
    },
    {
      id: "6",
      name: "Esther Howard",
      avatar: avatarThree,
      timeFrom: "7:00 Am",
      timeTo: "8:00 Am",
      title: "Kathryn Murphy",
      subTitle: "Kathryn Murphy",
      date: "2025-03-07",
    },
    {
      id: "7",
      name: "Esther Howard",
      avatar: avatarThree,
      timeFrom: "7:00 Am",
      timeTo: "8:00 Am",
      title: "Kathryn Murphy",
      subTitle: "Kathryn Murphy",
      date: "2025-05-07",
    },
    {
      id: "8",
      name: "Esther Howard",
      avatar: avatarThree,
      timeFrom: "7:00 Am",
      timeTo: "8:00 Am",
      title: "Kathryn Murphy",
      subTitle: "Kathryn Murphy",
      date: "2025-03-06",
    },
    {
      id: "9",
      name: "Esther Howard",
      avatar: avatarThree,
      timeFrom: "7:00 Am",
      timeTo: "8:00 Am",
      title: "Kathryn Murphy",
      subTitle: "Kathryn Murphy",
      date: "2025-03-06",
    },
    {
      id: "10",
      name: "Esther Howard",
      avatar: avatarThree,
      timeFrom: "7:00 Am",
      timeTo: "8:00 Am",
      title: "Kathryn Murphy",
      subTitle: "Kathryn Murphy",
      date: "2025-03-08",
    },
    {
      id: "11",
      name: "Esther Howard",
      avatar: avatarThree,
      timeFrom: "7:00 Am",
      timeTo: "8:00 Am",
      title: "Kathryn Murphy",
      subTitle: "Kathryn Murphy",
      date: "2025-03-06",
    },
    {
      id: "12",
      name: "Esther Howard",
      avatar: avatarThree,
      timeFrom: "7:00 Am",
      timeTo: "8:00 Am",
      title: "Kathryn Murphy",
      subTitle: "Kathryn Murphy",
      date: "2025-03-06",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null); // State for selected event
  console.log("selectedEvent", selectedEvent);

  const openModal = (event: EventClickArg) => {
    const eventData = event.event;
    if (eventData && eventData.extendedProps) {
      setSelectedEvent({
        id: eventData.id,
        name: eventData.extendedProps.name,
        avatar: eventData.extendedProps.avatar,
        timeFrom: eventData.extendedProps.timeFrom,
        timeTo: eventData.extendedProps.timeTo,
        title: eventData.title,
        subTitle: eventData.extendedProps.subTitle,
        date: eventData.start?.toISOString().split("T")[0] || ''
      });
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false); // Close the modal
    setSelectedEvent(null); // Clear selected event
  };

  const handleClickOutside = useCallback((event: MouseEvent) => {
    // Wrapped in useCallback
    const modal = document.getElementById("modal"); // Get the modal element
    if (modal && !modal.contains(event.target as Node)) {
      // Cast target to Node
      closeModal(); // Close modal if clicked outside
    }
  }, []); // Empty dependency array to ensure it doesn't change on every render

  React.useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]); // handleClickOutside is now stable

  const filteredEvents = (currentView: string) => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Start of the week
    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + (6 - today.getDay())); // End of the week
    const startOfYear = new Date(today.getFullYear(), 0, 1); // Start of the year
    const endOfYear = new Date(today.getFullYear(), 11, 31); // End of the year

    const filtered = allEvents.filter((event) => {
      // Filter from allEvents
      const eventDate = new Date(event.date);
      switch (currentView) {
        case "dayGridDay":
          return eventDate.toDateString() === today.toDateString();
        case "timeGridWeek":
          return eventDate >= startOfWeek && eventDate <= endOfWeek;
        case "dayGridYear":
          return eventDate >= startOfYear && eventDate <= endOfYear;
        default:
          return true; // Show all events for month and default case
      }
    });
    return filtered.map((event) => ({
      ...event,
      title: event.name, // Add title property for FullCalendar
      start: event.date, // Add start property for FullCalendar
      extendedProps: {
        name: event.name,
        subTitle: event.subTitle,
        timeFrom: event.timeFrom,
        timeTo: event.timeTo,
        avatar: event.avatar,
      },
    })); // Return the filtered events
  };

  // Add loading handler
  const handleLoading = (isLoading: boolean) => {
    setIsLoading(isLoading);
  };

  return (
    <div>
      {/* <h2 className="text-2xl font-semibold mb-4">My Calendar</h2> */}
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

      {isLoading && (
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      )}

      <div className={isLoading ? "hidden" : ""}>
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={view}
          editable={true}
          selectable={true}
          events={filteredEvents(view)} // Use filtered events based on the current view
          headerToolbar={{
            start: "prev,next today",
            center: "title",
            end: "dayGridMonth,timeGridWeek,dayGridDay",
          }}
          height="auto" // Let the calendar adapt to content
          aspectRatio={2.5} // Increase this value to reduce the height (default is 1.35)
          dayMaxEventRows={2} // Limit visible events per day
          dayMaxEvents={2} // For month view
          dayHeaderFormat={{ weekday: "short" }} // Shorter day headers
          dayCellClassNames="h-12"
          eventClick={(info) => {
            openModal(info); // Pass the entire info object instead of just info.event
          }}
          eventContent={(eventInfo) => {
            const { name, timeFrom, timeTo, avatar } =
              eventInfo.event.extendedProps;
            return (
              <div className="flex flex-col items-center justify-center h-full p-1 bg-[#F9FAFB] text-black text-center">
                <div className="flex justify-center mb-1">
                  <Image src={avatar} alt="avatar" width={40} height={40} />
                </div>
                <span className="inter text-xs font-medium leading-[16px] text-[#A4A4A4] ">
                  {timeFrom} - {timeTo}
                </span>
                <strong className="inter text-sm font-medium leading-[18px] text-[#1E1E1E] ">
                  {name}
                </strong>
                {/* Ensure subTitle is displayed */}
              </div>
            );
          }}
          loading={handleLoading}
        />
      </div>

      {/* Simple Modal for displaying event details */}
      {isModalOpen && selectedEvent && (
        <div
          className="absolute z-50"
          style={{
            top: `${
              (event as MouseEvent)?.clientY || window.innerHeight / 2
            }px`,
            left: `${
              (event as MouseEvent)?.clientX || window.innerWidth / 2
            }px`,
          }}
        >
          <div
            id="modal"
            className="bg-white p-4 rounded-lg shadow-lg w-[350px]"
          >
            <div>
              <div className="flex justify-between items-center inter text-lg font-semibold leading-[28px] text-[#00201F]">
                <p className="mt-2">
                  {new Date(selectedEvent.date).toLocaleDateString("en-US", {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "2-digit",
                  })}
                </p>
                <p className="">{selectedEvent.timeFrom}</p>
              </div>
              <div className="flex items-center gap-4 py-4">
                <div>
                  <Image
                    src={selectedEvent.avatar}
                    alt="avatar"
                    width={80}
                    height={80}
                  />
                </div>

                <div>
                  <p className="text-base font-semibold inter leading-[25px] text-[#070707]">
                    {selectedEvent.name}
                  </p>
                  <p className="inter text-sm font-normal leading-[22px] text-[#777980]">
                    {selectedEvent.subTitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
