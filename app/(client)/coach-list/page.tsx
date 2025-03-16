// app/coaches/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import { CoachFilters as CoachFiltersComponent } from './_components/coach-filter';
import { CoachFilters, CoachProps } from '@/app/interface/coase';
import { CoachGrid } from "./_components/coach-grid";
// import coachOne from "@/public/img/coach-list/coach-1.png";
// import coachTwo from "@/public/img/coach-list/coach-2.png";
// import coachThree from "@/public/img/coach-list/coach-3.png";
import { Calendar } from "lucide-react";
import { CustomCalendar } from "../_components/custom-calender";
import Suggestedcoach from "../_components/_landing_page/shared/Suggestedcoach";
import ShareBanner from "../about-us/_banner/ShareBanner";
import bannerImage from "@/public/img/coach-list/banner.png";


export default function CoachSearchPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [filters, setFilters] = useState<unknown>({});
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const [coachList, setCoachList] = useState<CoachProps[]>([]);
  console.log("filters", filters);
  

  useEffect(() => {
    const fetchCoachList = async () => {
      const data = await fetch("http://localhost:8000/api/v1/coach");
      const json = await data.json();
      console.log("json", json.coach);
      setCoachList(json.coach);
    };
    fetchCoachList();
  }, []);
  
  const handleFilterChange = (newFilters: CoachFilters) => {
    setFilters(newFilters);
  };

  const handleDateChange = (dates: Date[]) => {
    if (dates.length > 0) {
      setSelectedDate(dates[0]);
    }
  };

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
          <CoachFiltersComponent onFilterChange={handleFilterChange} />
        </div>
    
        <div className="lg:col-span-3 space-y-6">
          <div className="flex flex-col items-end">
            <div className="text-2xl inter font-normal leading-[38px] mb-2 text-[#1D1F2C]">
              Select Date and Time
            </div>
            <div className="w-full ">
              <div className="p-4 ">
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
            </div>
          </div>

          {/* <div className="relative"> */}
          <CoachGrid coaches={coachList} resultsCount={20} />
          {/* </div> */}
        </div>
      </div>
      </div>
      <Suggestedcoach/>
    </div>
   </div>
  );
}
