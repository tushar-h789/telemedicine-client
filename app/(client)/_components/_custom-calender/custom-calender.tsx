"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState, useEffect, JSX } from "react";

interface CustomCalendarProps {
  selectedDate: Date;
  onChange: (
    date: Date,
    timeSlots?: { startTime: Date; endTime: Date; slotId?: string }[],
    selectedTimeRanges?: string[],
    convertedDateTimes?: {
      startTime: string;
      endTime: string;
      slotId?: string;
    }[]
  ) => void;
  setShowCustomCalendar: (show: boolean) => void;
  coach: {
    groupedSlots?: Record<
      string,
      Array<{
        id: string;
        date: string;
        start_time: string;
        end_time: string;
        is_booked: boolean;
        status: "AVAILABLE" | "PENDING" | "CONFIRMED";
        schedule_id: string;
        createdAt: string;
      }>
    >;
    [key: string]: unknown;
  };
}

type TimeSlot = {
  id: string;
  timeRange: string;
  status: "AVAILABLE" | "PENDING" | "CONFIRMED";
};

export default function CustomCalendar({
  selectedDate: initialDate,
  onChange,
  setShowCustomCalendar,
  coach,
}: CustomCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [availableTimeSlots, setAvailableTimeSlots] = useState<TimeSlot[]>([]);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = (year: number, month: number) =>
    new Date(year, month + 1, 0).getDate();

  const getFirstDayOfMonth = (year: number, month: number) =>
    new Date(year, month, 1).getDay();

  const isToday = (year: number, month: number, day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const isSelected = (year: number, month: number, day: number) =>
    day === selectedDate.getDate() &&
    month === selectedDate.getMonth() &&
    year === selectedDate.getFullYear();

  const formatTimeRange = (startTime: string, endTime: string) => {
    const format = (t: string) => {
      const [h, m] = t.split(":");
      const hour = parseInt(h);
      const ampm = hour >= 12 ? "PM" : "AM";
      const formattedHour = hour % 12 || 12;
      return `${formattedHour}:${m} ${ampm}`;
    };
    return `${format(startTime)} - ${format(endTime)}`;
  };

  const getTimeSlotsWithStatus = (date: Date): TimeSlot[] => {
    if (!coach.groupedSlots) return [];
    const dateStr = date.toLocaleDateString("en-CA"); 
    const slots = coach.groupedSlots[dateStr];
    return (
      slots?.map((slot) => ({
        id: slot.id,
        timeRange: formatTimeRange(slot.start_time, slot.end_time),
        status: slot.status,
      })) || []
    );
  };

  const handleDateSelection = (year: number, month: number, day: number) => {
    const newDate = new Date(year, month, day, 12); // Set to noon to avoid timezone offset
    setSelectedDate(newDate);
    setSelectedTimes([]);
    setAvailableTimeSlots(getTimeSlotsWithStatus(newDate));
  };

  const handleTimeSelection = (time: string) => {
    setSelectedTimes((prev) =>
      prev.includes(time) ? prev.filter((t) => t !== time) : [time]
    );
  };

  const handleSubmit = () => {
    const selectedSlot = availableTimeSlots.find((slot) =>
      selectedTimes.includes(slot.timeRange)
    );
    if (!selectedSlot) return;

    const [startTimeStr, endTimeStr] = selectedSlot.timeRange.split(" - ");
    const parseTime = (str: string) => {
      const [time, period] = str.split(" ");
      const [h, m] = time.split(":").map(Number);
      let hour = h;
      if (period === "PM" && hour !== 12) hour += 12;
      if (period === "AM" && hour === 12) hour = 0;
      return { hour, minute: m };
    };

    const start = parseTime(startTimeStr);
    const end = parseTime(endTimeStr);
    const startDateTime = new Date(selectedDate);
    startDateTime.setHours(start.hour, start.minute);
    const endDateTime = new Date(selectedDate);
    endDateTime.setHours(end.hour, end.minute);

    onChange(
      selectedDate,
      [
        {
          startTime: startDateTime,
          endTime: endDateTime,
          slotId: selectedSlot.id,
        },
      ],
      selectedTimes,
      [
        {
          startTime: startDateTime.toLocaleString(),
          endTime: endDateTime.toLocaleString(),
          slotId: selectedSlot.id,
        },
      ]
    );
    setShowCustomCalendar(false);
  };

  const handlePrevMonth = () =>
    setCurrentMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );

  const handleNextMonth = () =>
    setCurrentMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );

  const renderCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const prevMonthDays = getDaysInMonth(
      month === 0 ? year - 1 : year,
      month === 0 ? 11 : month - 1
    );

    const cells: JSX.Element[] = [];
    for (let i = 0; i < firstDay; i++) {
      cells.push(
        <div key={`prev-${i}`} className="text-center py-2 text-gray-300">
          {prevMonthDays - firstDay + i + 1}
        </div>
      );
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = new Date(year, month, day).toLocaleDateString("en-CA");
      const hasSlot = coach.groupedSlots?.[dateStr]?.length > 0;
      cells.push(
        <div
          key={`day-${day}`}
          className={`text-center p-2 relative ${
            hasSlot ? "hover:bg-gray-50 cursor-pointer" : "text-gray-300"
          }`}
          onClick={() => hasSlot && handleDateSelection(year, month, day)}
        >
          {isSelected(year, month, day) ? (
            <div className="w-8 h-8 rounded-full bg-teal-800 text-white flex items-center justify-center mx-auto">
              {day}
            </div>
          ) : isToday(year, month, day) ? (
            <div className="w-8 h-8 rounded-full border border-gray-400 text-gray-700 flex items-center justify-center mx-auto">
              {day}
            </div>
          ) : (
            day
          )}
        </div>
      );
    }

    const rows = [];
    for (let i = 0; i < cells.length; i += 7) {
      rows.push(
        <div key={i} className="grid grid-cols-7">
          {cells.slice(i, i + 7)}
        </div>
      );
    }

    return rows;
  };

  useEffect(() => {
    setAvailableTimeSlots(getTimeSlotsWithStatus(selectedDate));
  }, [selectedDate, coach.groupedSlots]);

  return (
    <div className="absolute top-0 left-0 z-50 bg-white w-full rounded-lg shadow-xl border border-gray-200">
      <button
        onClick={() => setShowCustomCalendar(false)}
        className="absolute right-4 top-4 p-1 hover:bg-gray-100 rounded-full"
      >
        <X size={20} className="text-gray-500" />
      </button>

      <div className="p-6">
        <div className="text-xl font-medium mb-4">
          When would you like to meet?
        </div>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <div className="text-lg font-medium">
                {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </div>
              <div className="flex gap-2">
                <button onClick={handlePrevMonth} className="p-1 rounded-md hover:bg-gray-100">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={handleNextMonth} className="p-1 rounded-md hover:bg-gray-100">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 mb-2">
              {days.map((d) => (
                <div key={d} className="text-center font-medium py-2">{d}</div>
              ))}
            </div>
            <div className="space-y-1">{renderCalendar()}</div>
          </div>

          <div className="flex-1">
            <div className="text-lg mb-4">
              <p>Available times on {selectedDate.toLocaleDateString()}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-2"><p className="h-4 w-4 rounded-full bg-teal-800"></p><p>Booked</p></div>
                <div className="flex items-center gap-2"><p className="h-4 w-4 rounded-full bg-yellow-400"></p><p>Pending</p></div>
                <div className="flex items-center gap-2"><p className="h-4 w-4 rounded-full border border-gray-400"></p><p>Available</p></div>
              </div>
            </div>

            {availableTimeSlots.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 mb-6 max-h-[50vh] overflow-y-auto">
                {availableTimeSlots.map((slot) => {
                  const isSelected = selectedTimes.includes(slot.timeRange);
                  const baseStyle = "py-3 px-4 border rounded-md text-center transition-all md:text-base text-sm";
                  let slotStyle = "";
                  let disabled = false;

                  if (slot.status === "CONFIRMED") {
                    slotStyle = "bg-[#005f5a] text-gray-200 cursor-not-allowed border-gray-200";
                    disabled = true;
                  } else if (slot.status === "PENDING") {
                    slotStyle = "bg-yellow-100 text-yellow-700 cursor-not-allowed border-yellow-300";
                    disabled = true;
                  } else {
                    slotStyle = isSelected
                      ? "border-teal-800 text-teal-800"
                      : "border-gray-200 hover:border-gray-300";
                  }

                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => !disabled && handleTimeSelection(slot.timeRange)}
                      className={`${baseStyle} ${slotStyle}`}
                    >
                      {slot.timeRange}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                No available time slots for this date.
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={selectedTimes.length === 0}
              className={`w-full rounded-full py-3 font-medium transition-colors ${
                selectedTimes.length > 0
                  ? "bg-teal-800 text-white hover:bg-teal-700"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              {selectedTimes.length > 0
                ? "CONFIRMED Selection"
                : "Select a time"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
