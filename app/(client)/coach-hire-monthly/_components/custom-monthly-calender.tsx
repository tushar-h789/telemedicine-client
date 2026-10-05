import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState, useEffect } from "react";

interface CustomCalendarProps {
  selectedDate: Date;
  onChange: (date: Date, selectedTimeRanges?: { startTime: Date; endTime: Date }[]) => void;
  setShowCustomCalendar: (show: boolean) => void;  // Keep this name consistent
  coach: {
    groupedSlots?: Record<string, Array<{
      id: string;
      date: string;
      start_time: string;
      end_time: string;
      is_booked: boolean;
      schedule_id: string;
      createdAt: string;
    }>>;
    [key: string]: unknown;
  };
}

export default function CustomMonthlyCalendar({
  selectedDate,
  onChange,
  setShowCustomCalendar,
  coach,
}: CustomCalendarProps) {
  console.log("coach", coach);
  
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  // First, update the state type to handle slot objects
  const [availableTimeSlots, setAvailableTimeSlots] = useState<Array<{id: string; timeRange: string}>>([]);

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

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Get number of days in current month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get day of week for first day of month (0-6, where 0 is Sunday)
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  // Check if date is today
  const isToday = (year: number, month: number, day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  // Check if a particular day should be highlighted as selected
  const isSelected = (year: number, month: number, day: number) => {
    return (
      day === selectedDate.getDate() &&
      month === selectedDate.getMonth() &&
      year === selectedDate.getFullYear()
    );
  };

  // Check if a date has available slots
  const hasAvailableSlots = (year: number, month: number, day: number) => {
    const dateObj = new Date(year, month, day);
    const dateString = dateObj.toISOString().split('T')[0]; // Format: YYYY-MM-DD
    
    if (!coach.groupedSlots) return false;
    
    // Check if there are any slots for this date
    const slots = Object.entries(coach.groupedSlots).find(([key]) => {
      return key.startsWith(dateString.slice(0, 10));
    });
    
    if (!slots) return false;
    
    // Check if any slots are not booked
    return slots[1].some(slot => !slot.is_booked);
  };

  // Format time from 24h to 12h format with AM/PM
  const formatTimeRange = (startTime: string, endTime: string) => {
    const formatSingleTime = (time: string) => {
      const [hours, minutes] = time.split(':');
      const hour = parseInt(hours, 10);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const formattedHour = hour % 12 || 12;
      return `${formattedHour}:${minutes} ${ampm}`;
    };

    return `${formatSingleTime(startTime)} - ${formatSingleTime(endTime)}`;
  };

  // Get available time slots for the selected date
  const getAvailableTimeSlots = (date: Date) => {
    if (!coach.groupedSlots) return [];
    
    const dateString = date.toISOString().split('T')[0];
    const slotsForDate = Object.entries(coach.groupedSlots).find(([key]) => {
      return key.startsWith(dateString);
    });
    
    if (!slotsForDate) return [];
    
    return slotsForDate[1]
      .filter(slot => !slot.is_booked)
      .map(slot => ({
        id: slot.id,
        timeRange: formatTimeRange(slot.start_time, slot.end_time)
      }));
  };

  // Update the time slots section in the return statement
  <div className="grid grid-cols-2 gap-3 mb-6">
    {availableTimeSlots.map((slot) => (
      <button
        key={slot.id} // Using the unique slot ID as key
        onClick={() => handleTimeSelection(slot.timeRange)}
        className={`
          py-3 px-4 border rounded-md text-center transition-all 
          ${
            selectedTimes.includes(slot.timeRange)
              ? "border-teal-800 text-teal-800"
              : "border-gray-200 hover:border-gray-300"
          }
        `}
      >
        {slot.timeRange}
      </button>
    ))}
  </div>

  // Handle time slot selection
  const handleTimeSelection = (time: string) => {
    if (selectedTimes.includes(time)) {
      setSelectedTimes(selectedTimes.filter((t) => t !== time));
    } else {
      if (selectedTimes.length < 3) {
        setSelectedTimes([...selectedTimes, time]);
      }
    }
  };

  // Handle date selection
  const handleDateSelection = (year: number, month: number, day: number) => {
    const newDate = new Date(year, month, day);
    onChange(newDate);
  };

  // Handle submit function
  const handleSubmit = () => {
    const selectedDateTimes = selectedTimes.map((timeRange) => {
      const [startTimeStr, endTimeStr] = timeRange.split(' - ');
      
      const [startTime, startPeriod] = startTimeStr.split(' ');
      const [startHours, startMinutes] = startTime.split(':');
      let startHour = parseInt(startHours);
      if (startPeriod === 'PM' && startHour !== 12) startHour += 12;
      if (startPeriod === 'AM' && startHour === 12) startHour = 0;

      const [endTime, endPeriod] = endTimeStr.split(' ');
      const [endHours, endMinutes] = endTime.split(':');
      let endHour = parseInt(endHours);
      if (endPeriod === 'PM' && endHour !== 12) endHour += 12;
      if (endPeriod === 'AM' && endHour === 12) endHour = 0;

      const startDateTime = new Date(selectedDate);
      startDateTime.setHours(startHour, parseInt(startMinutes));

      const endDateTime = new Date(selectedDate);
      endDateTime.setHours(endHour, parseInt(endMinutes));

      return {
        startTime: startDateTime,
        endTime: endDateTime
      };
    });

    // Pass both the date and time ranges to the parent component
    onChange(selectedDate, selectedDateTimes);
    setShowCustomCalendar(false);
  };

  // Navigate to previous month
  const handlePrevMonth = () => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev);
      newMonth.setMonth(prev.getMonth() - 1);
      return newMonth;
    });
  };

  // Navigate to next month
  const handleNextMonth = () => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev);
      newMonth.setMonth(prev.getMonth() + 1);
      return newMonth;
    });
  };

  // Render calendar grid
  const renderCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    // Calculate previous month's days that appear in this calendar view
    const prevMonthYear = month === 0 ? year - 1 : year;
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevMonthDays = getDaysInMonth(prevMonthYear, prevMonth);

    const calendarRows = [];
    let calendarCells = [];

    // Previous month's days
    for (let i = 0; i < firstDay; i++) {
      calendarCells.push(
        <div key={`prev-${i}`} className="text-center py-2 text-gray-300">
          {prevMonthDays - firstDay + i + 1}
        </div>
      );
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const hasSlots = hasAvailableSlots(year, month, day);
      const cellClasses = `text-center p-2 relative ${
        hasSlots 
          ? isSelected(year, month, day)
            ? ""
            : "hover:bg-gray-50 cursor-pointer"
          : "text-gray-300 cursor-not-allowed"
      }`;

      calendarCells.push(
        <div
          key={`current-${day}`}
          className={cellClasses}
          onClick={() => hasSlots && handleDateSelection(year, month, day)}
        >
          {isSelected(year, month, day) ? (
            <div className="w-8 h-8 rounded-full bg-teal-800 text-white flex items-center justify-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {day}
            </div>
          ) : isToday(year, month, day) ? (
            <div className="w-8 h-8 rounded-full text-gray-800 flex items-center justify-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-gray-300">
              {day}
            </div>
          ) : (
            day
          )}
          {hasSlots && !isSelected(year, month, day) && (
            <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-teal-800 rounded-full"></span>
          )}
        </div>
      );

      // Start a new row after every 7 cells
      if ((firstDay + day) % 7 === 0 || day === daysInMonth) {
        calendarRows.push(
          <div key={`row-${calendarRows.length}`} className="grid grid-cols-7">
            {calendarCells}
          </div>
        );
        calendarCells = [];
      }
    }

    // Next month's days to fill the last row
    const cellsInLastRow = calendarCells.length;
    if (cellsInLastRow > 0) {
      for (let i = 0; i < 7 - cellsInLastRow; i++) {
        calendarCells.push(
          <div key={`next-${i}`} className="text-center py-2 text-gray-300">
            {i + 1}
          </div>
        );
      }
      calendarRows.push(
        <div key={`row-${calendarRows.length}`} className="grid grid-cols-7">
          {calendarCells}
        </div>
      );
    }

    return calendarRows;
  };

  // Update available time slots when selected date changes
  useEffect(() => {
    if (selectedDate) {
      const slots = getAvailableTimeSlots(selectedDate);
      setAvailableTimeSlots(slots);
      setSelectedTimes([]); // Reset selected times when date changes
    }
  }, [selectedDate, coach.groupedSlots]);

  return (
    <div className="absolute top-0 left-0 z-50 bg-white w-full rounded-lg shadow-xl border border-gray-200">
      {/* Add close button */}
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
          {/* Calendar Section */}
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <div className="text-lg font-medium">
                {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handlePrevMonth}
                  className="p-1 rounded-md hover:bg-gray-100"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-1 rounded-md hover:bg-gray-100"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Calendar Grid Header */}
            <div className="grid grid-cols-7 mb-2">
              {days.map((day) => (
                <div key={day} className="text-center font-medium py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="space-y-1">{renderCalendar()}</div>
          </div>

          {/* Time Selection Section */}
          <div className="flex-1">
            <div className="text-lg mb-4">Available times on {selectedDate.toLocaleDateString()}</div>
            
            {availableTimeSlots.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 mb-6">
                {availableTimeSlots.map((slot) => (
                  <button
                    key={slot.id} // Using the unique slot ID as key
                    onClick={() => handleTimeSelection(slot.timeRange)}
                    className={`
                      py-3 px-4 border rounded-md text-center transition-all 
                      ${
                        selectedTimes.includes(slot.timeRange)
                          ? "border-teal-800 text-teal-800"
                          : "border-gray-200 hover:border-gray-300"
                      }
                    `}
                  >
                    {slot.timeRange}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                No available time slots for this date.
              </div>
            )}

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={selectedTimes.length === 0}
              className={`w-full rounded-full py-3 font-medium transition-colors ${
                selectedTimes.length > 0
                  ? "bg-teal-800 text-white hover:bg-teal-700"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              {selectedTimes.length > 0 ? "Confirm Selection" : "Select a time"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}