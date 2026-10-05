// app/coaches/page.tsx
"use client";

import React, { useState } from "react";
import { CoachFilters as CoachFiltersComponent } from "./_components/coach-filter";
// import { CoachFilters, CoachProps } from "@/app/interface/coase";
import { CoachFilters } from "@/app/interface/coase";
import { CoachGrid } from "./_components/coach-grid";
import { useGetAllFilteredCoachesQuery } from "@/src/redux/api/allCoachApi";
import ShareBanner from "../about-us/_banner/ShareBanner";
import bannerImage from "@/public/img/coach-list/banner.png";
// import CustomCalendar from "../_components/_custom-calender/custom-calender";
import { Calendar } from "lucide-react";
import Suggestedcoach from "../../(public)/_landing_page/shared/Suggestedcoach";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function CoachSearchPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [filters, setFilters] = useState<CoachFilters>({});
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);

  // Replace serviceApi with filtered coaches api
  const filterParams = {
    location: filters.location,
    priceMin: filters.priceRange?.[0],
    priceMax: filters.priceRange?.[1],
    specialties: filters.specialties?.join(","),
    gender: filters.gender?.join(","),
    rating: filters.rating,
    date: selectedDate?.toISOString(),
  };

  const { data: coachServices, isLoading } =
    useGetAllFilteredCoachesQuery(filterParams);

  // Only log when data is available
  if (coachServices?.data) {
    // console.log("coachServices", coachServices);
  }

  const handleFilterChange = (newFilters: CoachFilters) => {
    setFilters(newFilters);
  };

  const handleDateChange = (dates: Date[]) => {
    if (dates.length > 0) {
      setSelectedDate(dates[0]);
    }
  };

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedGender, setSelectedGender] = useState<string[]>([]);
  const [priceRange, setPriceRange] = React.useState<[number, number]>([
    0, 2000,
  ]);

  const toggleGender = (gender: string) => {
    setSelectedGender((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCoach = React.useMemo(() => {
    let filtered = coachServices;

    if (selectedCategories.length > 0) {
      filtered = filtered?.filter((coach) =>
        coach?.categories?.some((category) =>
          selectedCategories.includes(category)
        )
      );
    }

    if (selectedGender.length > 0) {
      filtered = filtered?.filter((coach) =>
        selectedGender.some(
          (gen) => gen.toLowerCase() === coach?.gender?.toLowerCase()
        )
      );
    }

    // 3. Filter by price range (check if coach's price overlaps with selected range)
    const [minSelected, maxSelected] = priceRange;

    filtered = filtered?.filter((coach) => {
      const coachMin = coach?.min_price ?? 0;
      const coachMax = coach?.max_price ?? 0;
      console.log(coachMax,"coachnmax",coachMin,"min")
      return coachMax >= minSelected && coachMin <= maxSelected;
    });

    return filtered;
  }, [selectedCategories, coachServices, selectedGender,priceRange]);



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
                selectedGender={selectedGender}
                toggleGender={toggleGender}
                selectedCategories={selectedCategories}
                toggleCategory={toggleCategory}
                setPriceRange={setPriceRange}
                priceRange={priceRange}
                onFilterChange={handleFilterChange}
              />
            </div>

            <div className="lg:col-span-3 space-y-6">
              {/* Calendar section calender is============================= hidden need to change if want to show ============================================== */}
              <div className=" flex-col items-end hidden">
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
                          {/* <CustomCalendar
                          selectedDate={selectedDate || new Date()}
                            onChange={(date: Date) => handleDateChange([date])}
                            setShowCustomCalendar={setShowCustomCalendar}
                          />  */}

                          <DatePicker
                            selected={selectedDate}
                            onChange={(date: Date) => {
                              handleDateChange([date]);
                              setShowCustomCalendar(false);
                            }}
                            inline
                            minDate={new Date()}
                            dateFormat="MMMM d, yyyy"
                            className="w-full"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-600"></div>
                </div>
              ) : (
                <CoachGrid coaches={filteredCoach || []} />
              )}
            </div>
          </div>
        </div>
        <Suggestedcoach />
      </div>
    </div>
  );
}
