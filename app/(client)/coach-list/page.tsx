// app/coaches/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import { CoachFilters as CoachFiltersComponent } from "./_components/coach-filter";
import { CoachFilters, CoachProps } from "@/app/interface/coase";
import { CoachGrid } from "./_components/coach-grid";
// import coachOne from "@/public/img/coach-list/coach-1.png";
// import coachTwo from "@/public/img/coach-list/coach-2.png";
// import coachThree from "@/public/img/coach-list/coach-3.png";
import { Calendar } from "lucide-react";
import { CustomCalendar } from "../_components/custom-calender";
import Suggestedcoach from "../_components/_landing_page/shared/Suggestedcoach";
import ShareBanner from "../about-us/_banner/ShareBanner";
import bannerImage from "@/public/img/coach-list/banner.png";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export default function CoachSearchPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const [coachList, setCoachList] = useState<CoachProps[]>([]);

  useEffect(() => {
    const fetchCoachList = async () => {
      const data = await fetch("http://localhost:8000/api/v1/coach");
      const json = await data.json();
      console.log("json", json.coach);
      setCoachList(json.coach);
    };
    fetchCoachList();
  }, []);

  const handleFilterChange = async (newFilters: CoachFilters) => {
    // Convert filters to URL parameters
    const params = new URLSearchParams();

    if (newFilters.location) params.append("location", newFilters.location);
    if (newFilters.minPrice)
      params.append("minPrice", newFilters.minPrice.toString());
    if (newFilters.maxPrice)
      params.append("maxPrice", newFilters.maxPrice.toString());
    if (newFilters.serviceType?.length)
      params.append("serviceType", newFilters.serviceType.join(","));
    if (newFilters.gender?.length) {
      // Convert gender values to lowercase for consistency
      const genderValues = newFilters.gender.map((g) => g.toLowerCase());
      params.append("gender", genderValues.join(","));
    }
    if (newFilters.rating) params.append("rating", newFilters.rating);

    // Fetch filtered results
    const data = await fetch(
      `http://localhost:8000/api/v1/coach?${params.toString()}`
    );
    const json = await data.json();
    console.log("json filtered coach", json.coach);
    setCoachList(json.coach);
  };

  const handleDateChange = (dates: Date[]) => {
    if (dates.length > 0) {
      setSelectedDate(dates[0]);
    }
  };

  const [schedules, setSchedules] = useState([]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const router = useRouter();

  // Fetch coach schedules when date is selected
  useEffect(() => {
    const fetchSchedules = async () => {
      if (selectedDate && coachList.length > 0) {
        try {
          const response = await fetch(
            `http://localhost:8000/api/v1/schedule?coachId=${coachList[0]._id}&date=${selectedDate.toISOString()}`
          );
          const data = await response.json();
          console.log("schedules", data.schedule);
          setSchedules(data.schedules);
        } catch (error) {
          console.error("Error fetching schedules:", error);
          toast.error("Failed to fetch schedules");
        }
      }
    };

    fetchSchedules();
  }, [selectedDate, coachList]);

  const handleBooking = async (coachId, scheduleId, timeSlot) => {
    try {
      // Assuming you have the user ID from authentication
      const userId = "user_id_here"; // Replace with actual user ID from your auth system
      
      const response = await fetch("http://localhost:8000/api/v1/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          coachId,
          scheduleId,
          timeSlot,
          bookingDate: selectedDate,
        }),
      });

      const data = await response.json();
      console.log("Booking response:", data);
      
      
      if (data.success) {
        toast.success("Booking successful!");
        router.push("/bookings"); // Redirect to bookings page
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Failed to create booking");
    }
  };

  // Add this in your JSX where you want to show time slots
  const renderTimeSlots = () => {
    if (!schedules.length) return null;

    return (
      <div className="mt-4">
        <h3 className="text-xl font-semibold mb-3">Available Time Slots</h3>
        <div className="grid grid-cols-3 gap-3">
          {schedules[0]?.timeSlots.map((slot, index) => (
            !slot.isBooked && (
              <button
                key={index}
                onClick={() => handleBooking(
                  schedules[0].coachId._id,
                  schedules[0]._id,
                  {
                    startTime: slot.startTime,
                    endTime: slot.endTime
                  }
                )}
                className="p-2 border rounded-md hover:bg-blue-50 transition-colors"
              >
                {slot.startTime} - {slot.endTime}
              </button>
            )
          ))}
        </div>
      </div>
    );
  };

  // Add this inside your calendar section
  return (
    <div>
      <ShareBanner
        bannerImage={bannerImage.src}
        title="Find Your Perfect Coach for Life, Wellness & Nutrition"
        description="Empower your journey with expert coaching tailored to your goals improve health, navigate transitions, or achieve life balance effortlessly."
      />
      <div className="mx-auto py-8 px-4 mt-[120px]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <CoachFiltersComponent
                filteredCoach={coachList}
                onFilterChange={handleFilterChange}
              />
            </div>

            <div className="lg:col-span-3 space-y-6">
              <div className="flex flex-col items-end">
                <div className="text-2xl inter font-normal leading-[38px] mb-2 text-[#1D1F2C]">
                  Select Date and Time
                </div>
                <div className="w-full">
                  <div className="p-4">
                    <div className="relative flex flex-col items-end">
                      <div
                        className="flex items-center gap-x-4 border rounded-full border-[#D2D2D5] px-6 py-4 cursor-pointer hover:bg-[#F5F5F5] transition-all duration-300 ease-in-out"
                        onClick={() => setShowCustomCalendar(true)}
                      >
                        <p className="text-lg inter font-normal leading-7 text-[#777980]">
                          Select Date
                        </p>
                        <Calendar className="text-[#777980]" />
                      </div>

                      {showCustomCalendar && (
                        <div className="absolute z-50 bg-white rounded-lg shadow-2xl top-20 right-0">
                          <CustomCalendar
                            selectedDate={selectedDate || new Date()}
                            onChange={handleDateChange}
                            setShowCustomCalendar={setShowCustomCalendar}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Add time slots section */}
                  {selectedDate && (
                    <div className="mt-6 p-4 border rounded-lg">
                      <h3 className="text-xl font-semibold mb-4">Available Time Slots</h3>
                      <div className="grid grid-cols-3 gap-4">
                        {schedules?.length > 0 && schedules[0]?.timeSlots?.map((slot, index) => (
                          !slot.isBooked && (
                            <button
                              key={index}
                              onClick={() => handleBooking(
                                schedules[0].coachId._id,
                                schedules[0]._id,
                                {
                                  startTime: slot.startTime,
                                  endTime: slot.endTime
                                }
                              )}
                              className={`p-3 rounded-lg text-center transition-all duration-300 
                                ${selectedTimeSlot === index 
                                  ? 'bg-blue-500 text-white' 
                                  : 'bg-gray-50 hover:bg-blue-50'
                                }`}
                            >
                              {slot.startTime} - {slot.endTime}
                            </button>
                          )
                        ))}
                      </div>
                      
                      {selectedTimeSlot !== null && (
                        <div className="mt-6 flex justify-end">
                          <button
                            onClick={() => handleBookingConfirm()}
                            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                          >
                            Confirm Booking
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <CoachGrid coaches={coachList} resultsCount={20} />
            </div>
          </div>
        </div>
        <Suggestedcoach />
      </div>
    </div>
  );
}
