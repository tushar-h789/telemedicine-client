import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState, useRef } from "react";

export const CustomCalendar = ({
  selectedDate,
  onChange,
  setShowCustomCalendar,
}: {
  selectedDate: Date;
  onChange: (date: Date[]) => void;
  setShowCustomCalendar: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [tempDate, setTempDate] = useState(selectedDate);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [customTime, setCustomTime] = useState({
    hours: "06",
    minutes: "29",
    period: "AM",
  });
  console.log(setCustomTime);
  

  const [timeSlots, setTimeSlots] = useState([
    "11:00am",
    "12:00pm",
    "1:00pm",
    "2:00pm",
    "3:00pm",
    "4:00pm",
  ]);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const days = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; // Adjust for Monday as first day of week
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isPastDate = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleDateSelection = (year: number, month: number, day: number) => {
    const newDate = new Date(year, month, day);
    if (!isPastDate(newDate)) {
      setTempDate(newDate);
      setSelectedTimes([]);
    }
  };

  const convertTo24Hour = (timeStr: string) => {
    const [hourStr, period] = timeStr.split(":");
    let hour = parseInt(hourStr);
    if (period.includes("pm") && hour !== 12) hour += 12;
    else if (period.includes("am") && hour === 12) hour = 0;
    return hour;
  };

  const handleTimeSelection = (time: string) => {
    const [hourStr, period] = time.split(":");
    let hour = parseInt(hourStr);

    if (period.includes("pm") && hour !== 12) hour += 12;
    else if (period.includes("am") && hour === 12) hour = 0;

    const timeDate = new Date(tempDate);
    timeDate.setHours(hour);

    if (isToday(tempDate) && timeDate < new Date()) {
      return;
    }

    setSelectedTimes((prev) => {
      if (prev.includes(time)) {
        return prev.filter((t) => t !== time);
      } else {
        return [...prev, time].sort((a, b) => {
          const timeA = convertTo24Hour(a);
          const timeB = convertTo24Hour(b);
          return timeA - timeB;
        });
      }
    });
  };

  const renderCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);

    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<td key={`empty-${i}`} className="p-2"></td>);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const currentDate = new Date(year, month, i);
      const isSelected =
        tempDate.getDate() === i &&
        tempDate.getMonth() === month &&
        tempDate.getFullYear() === year;
      const isPast = isPastDate(currentDate);
      const isTodayDate = isToday(currentDate);

      days.push(
        <td key={`day-${i}`} className="p-0 text-center">
          <button
            disabled={isPast}
            className={`w-10 h-10 rounded-full ${
              isSelected
                ? "bg-teal-700 text-white"
                : isTodayDate
                ? "border border-teal-700 text-teal-700"
                : "hover:bg-gray-100"
            } ${isPast ? "text-gray-300 cursor-not-allowed" : ""}`}
            onClick={() => handleDateSelection(year, month, i)}
          >
            {i}
          </button>
        </td>
      );
    }

    return days;
  };

  const getAvailableTimeSlots = () => {
    if (isPastDate(tempDate)) return [];

    if (isToday(tempDate)) {
      const currentHour = new Date().getHours();
      return timeSlots
        .filter((slot) => {
          const slotHour = convertTo24Hour(slot);
          return slotHour > currentHour;
        })
        .sort((a, b) => {
          const timeA = convertTo24Hour(a);
          const timeB = convertTo24Hour(b);
          return timeA - timeB;
        });
    }

    return timeSlots.sort((a, b) => {
      const timeA = convertTo24Hour(a);
      const timeB = convertTo24Hour(b);
      return timeA - timeB;
    });
  };

  const handleConfirm = () => {
    if (selectedTimes.length > 0) {
      const selectedDates = selectedTimes.map((timeStr) => {
        const [hourStr, period] = timeStr.split(":");
        let hour = parseInt(hourStr);
        if (period.includes("pm") && hour !== 12) hour += 12;
        else if (period.includes("am") && hour === 12) hour = 0;

        const finalDate = new Date(tempDate);
        finalDate.setHours(hour, 0, 0, 0);
        return finalDate;
      });

      onChange(selectedDates);
      setShowCustomCalendar(false);
    }
  };

  const handlePrevMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() - 1);
    setCurrentMonth(newMonth);
  };

  const handleNextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + 1);
    setCurrentMonth(newMonth);
  };

  const formatMonthYear = (date: Date) => {
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const renderCalendarGrid = () => {
    const days = renderCalendarDays();
    const rows = [];
    let cells: React.ReactNode[] = [];

    days.forEach((day, i) => {
      if (i > 0 && i % 7 === 0) {
        rows.push(<tr key={`row-${i}`}>{cells}</tr>);
        cells = [];
      }
      cells.push(day);
    });

    if (cells.length > 0) {
      while (cells.length < 7) {
        cells.push(<td key={`empty-end-${cells.length}`}></td>);
      }
      rows.push(<tr key={`row-last`}>{cells}</tr>);
    }

    return rows;
  };

  const TimePickerPopup = () => {
    // Generate time options
    const hours = Array.from({ length: 24 }, (_, i) =>
      i.toString().padStart(2, "0")
    );
    const minutes = Array.from({ length: 60 }, (_, i) =>
      i.toString().padStart(2, "0")
    );
    const periods = ["AM", "PM"];

    // Add refs for scroll containers
    const hoursRef = useRef<HTMLDivElement | null>(null);
    const minutesRef = useRef<HTMLDivElement | null>(null);
    const periodsRef = useRef<HTMLDivElement | null>(null);

    // Add state for tracking drag
    const [isDragging, setIsDragging] = useState(false);
    const [startY, setStartY] = useState(0);
    const [scrollTop, setScrollTop] = useState(0);
    const [activeContainer, setActiveContainer] =
      useState<HTMLDivElement | null>(null);

    // Function to get the centered item from a scroll container
    const getCenteredItem = (containerRef: React.RefObject<HTMLDivElement | null>) => {
      if (!containerRef.current) return null;

      const container = containerRef.current;
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.top + containerRect.height / 2;

      const items = container.getElementsByTagName("div");
      let closest = null;
      let minDistance = Infinity;

      for (const item of items) {
        const itemRect = item.getBoundingClientRect();
        const itemCenter = itemRect.top + itemRect.height / 2;
        const distance = Math.abs(containerCenter - itemCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closest = item;
        }
      }

      return closest?.textContent || null;
    };

    const handleCustomTimeConfirm = () => {
      // Get the centered values from each scroll container
      const selectedHour = getCenteredItem(hoursRef) || customTime.hours;
      const selectedMinute = getCenteredItem(minutesRef) || customTime.minutes;
      const selectedPeriod = getCenteredItem(periodsRef) || customTime.period;

      let hour = parseInt(selectedHour);
      if (selectedPeriod === "PM" && hour !== 12) hour += 12;
      else if (selectedPeriod === "AM" && hour === 12) hour = 0;

      const timeStr = `${
        hour === 0 ? "12" : hour > 12 ? hour - 12 : hour
      }:${selectedMinute}${selectedPeriod.toLowerCase()}`;

      // Add the new time to timeSlots if it doesn't exist
      if (!timeSlots.includes(timeStr)) {
        setTimeSlots((prev) =>
          [...prev, timeStr].sort((a, b) => {
            const timeA = convertTo24Hour(a);
            const timeB = convertTo24Hour(b);
            return timeA - timeB;
          })
        );
      }

      handleTimeSelection(timeStr);
      setShowTimePicker(false);
    };

    const handleMouseDown = (
      e: React.MouseEvent,
      container: HTMLDivElement
    ) => {
      setIsDragging(true);
      setStartY(e.pageY - container.offsetTop);
      setScrollTop(container.scrollTop);
      setActiveContainer(container);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
      if (!isDragging || !activeContainer) return;

      const y = e.pageY - activeContainer.offsetTop;
      const walk = (y - startY) * 2; // Scroll multiplier
      activeContainer.scrollTop = scrollTop - walk;
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setActiveContainer(null);
    };

    return (
      <div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-lg shadow-xl border border-gray-200 w-64"
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-medium text-teal-800 inter">Set Time</span>
          <button
            onClick={() => setShowTimePicker(false)}
            className="text-gray-500 hover:text-gray-700 border border-gray-200 rounded-full p-1 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex justify-center gap-2 relative">
          <div className="absolute left-0 right-0 top-[50%] -translate-y-1/2 h-8 bg-gray-50 pointer-events-none" />
          <div className="absolute left-0 right-0 bottom-[60px] h-[1px] bg-gray-200" />

          {/* Hours Column */}
          <div
            ref={hoursRef}
            className="h-[150px] overflow-y-auto scrollbar-hide relative time-scroll border-b select-none cursor-grab active:cursor-grabbing"
            onMouseDown={(e) =>
              hoursRef.current && handleMouseDown(e, hoursRef.current)
            }
            onMouseMove={handleMouseMove}
          >
            <div className="py-[60px] space-y-2">
              {hours.map((hour) => (
                <div
                  key={hour}
                  className={`px-4 py-1 text-center transition-all duration-200 ${
                    customTime.hours === hour
                      ? "text-teal-800 transform scale-110 font-medium"
                      : "text-gray-400 scale-100"
                  }`}
                >
                  {hour}
                </div>
              ))}
            </div>
          </div>

          <div className="text-xl self-center">:</div>

          {/* Minutes Column */}
          <div
            ref={minutesRef}
            className="h-[150px] overflow-y-auto scrollbar-hide relative time-scroll border-b select-none cursor-grab active:cursor-grabbing"
            onMouseDown={(e) =>
              minutesRef.current && handleMouseDown(e, minutesRef.current)
            }
            onMouseMove={handleMouseMove}
          >
            <div className="py-[60px] space-y-2">
              {minutes.map((minute) => (
                <div
                  key={minute}
                  className={`px-4 py-1 text-center transition-all duration-200 ${
                    customTime.minutes === minute
                      ? "text-teal-800 transform scale-110 font-medium"
                      : "text-gray-400 scale-100"
                  }`}
                >
                  {minute}
                </div>
              ))}
            </div>
          </div>

          {/* AM/PM Column */}
          <div
            ref={periodsRef}
            className="h-[150px] overflow-y-auto scrollbar-hide relative time-scroll border-b ml-4 select-none cursor-grab active:cursor-grabbing"
            onMouseDown={(e) =>
              periodsRef.current && handleMouseDown(e, periodsRef.current)
            }
            onMouseMove={handleMouseMove}
          >
            <div className="py-[60px] space-y-2">
              {periods.map((period) => (
                <div
                  key={period}
                  className={`px-4 py-1 text-center transition-all duration-200 ${
                    customTime.period === period
                      ? "text-teal-800 transform scale-110 font-medium"
                      : "text-gray-400 scale-100"
                  }`}
                >
                  {period}
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleCustomTimeConfirm}
          className="mt-6 w-full p-3 rounded-md bg-white text-teal-800 border border-teal-800 flex items-center justify-center gap-2 hover:bg-teal-800 hover:text-white transition-all duration-300 cursor-pointer inter"
        >
          Confirm time
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </button>
      </div>
    );
  };

  return (
    <div className="max-w-full flex flex-col mx-auto rounded-lg shadow-2xl border border-gray-200 relative px-4">
      <div className="flex flex-col md:flex-row justify-between items-center p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <button
            className="rounded-full p-1 hover:bg-gray-100"
            onClick={handlePrevMonth}
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-lg">{formatMonthYear(currentMonth)}</span>
          <button
            className="rounded-full p-1 hover:bg-gray-100"
            onClick={handleNextMonth}
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-lg">
            {tempDate.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </div>
          <button
            className="rounded-full p-1 hover:bg-gray-100 border border-gray-200 cursor-pointer"
            onClick={() => setShowCustomCalendar(false)}
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row">
        <div className="p-4 flex-1">
          <table className="w-full">
            <thead>
              <tr>
                {days.map((day) => (
                  <th key={day} className="p-2 text-center">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{renderCalendarGrid()}</tbody>
          </table>
        </div>

        <div className="w-full md:w-64 pl-0 md:pl-6 p-4">
          <h3 className="text-base mb-4">
            {tempDate.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </h3>
          <div className="flex flex-col gap-2">
            {getAvailableTimeSlots().map((time) => (
              <button
                key={time}
                className={`p-3 rounded-md text-center border ${
                  selectedTimes.includes(time)
                    ? "bg-teal-800 text-white border-teal-800"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => handleTimeSelection(time)}
              >
                {time}
              </button>
            ))}
          </div>
          {selectedTimes.length > 0 ? (
            <button
              className="mt-4 w-full p-3 rounded-md bg-teal-800 text-white flex items-center justify-center"
              onClick={handleConfirm}
            >
              Confirm Selection
            </button>
          ) : (
            <button
              className="mt-4 w-full p-3 rounded-md bg-teal-800 text-white flex items-center justify-center"
              onClick={() => setShowTimePicker(true)}
            >
              Set Time
            </button>
          )}
        </div>
      </div>

      {showTimePicker && <TimePickerPopup />}
    </div>
  );
};
