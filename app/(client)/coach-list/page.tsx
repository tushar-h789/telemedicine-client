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

// Mock data - in a real app this would come from an API
// const mockCoaches: CoachProps[] = [
//   {
//     id: "1",
//     name: "Bessie Cooper",
//     title: "Life Coach",
//     imageUrl: coachOne,
//     startingPrice: 100,
//     maxPrice: 200,
//     specialty: "Life Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "2",
//     name: "Guy Hawkins",
//     title: "Nutrition Coach",
//     imageUrl: coachTwo,
//     startingPrice: 120,
//     maxPrice: 300,
//     specialty: "Nutrition Coach",
//     availability: "New",
//   },
//   {
//     id: "3",
//     name: "Courtney Henry",
//     title: "Nutrition Coach",
//     imageUrl: coachThree,
//     startingPrice: 90,
//     maxPrice: 200,
//     specialty: "Nutrition Coach",
//     availability: "Popular",
//   },
//   {
//     id: "4",
//     name: "Darrell Steward",
//     title: "Financial Coach",
//     imageUrl: coachThree,
//     startingPrice: 150,
//     maxPrice: 350,
//     specialty: "Financial Coach",
//     availability: "Popular",
//   },
//   {
//     id: "5",
//     name: "Jenny Wilson",
//     title: "Financial Coach",
//     imageUrl: coachOne,
//     startingPrice: 110,
//     maxPrice: 280,
//     specialty: "Financial Coach",
//     availability: "Popular",
//   },
//   {
//     id: "6",
//     name: "Kathryn Murphy",
//     title: "Wellness Coach",
//     imageUrl: coachOne,
//     startingPrice: 140,
//     maxPrice: 300,
//     specialty: "Wellness Coach",
//     availability: "Popular",
//   },
//   // Add more coaches to match the layout in the image
//   {
//     id: "7",
//     name: "Albert Flores",
//     title: "Financial Coach",
//     imageUrl: coachThree,
//     startingPrice: 130,
//     maxPrice: 280,
//     specialty: "Financial Coach",
//     availability: "Popular",
//   },
//   {
//     id: "8",
//     name: "Ronald Richards",
//     title: "Nutrition Coach",
//     imageUrl: coachTwo,
//     startingPrice: 100,
//     maxPrice: 220,
//     specialty: "Nutrition Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "9",
//     name: "Wade Warren",
//     title: "Nutrition Coach",
//     imageUrl: coachOne,
//     startingPrice: 120,
//     maxPrice: 240,
//     specialty: "Nutrition Coach",
//     availability: "Popular",
//   },
//   {
//     id: "10",
//     name: "Eleanor Pena",
//     title: "Life Coach",
//     imageUrl: coachTwo,
//     startingPrice: 95,
//     maxPrice: 250,
//     specialty: "Life Coach",
//     availability: "New",
//   },
//   {
//     id: "11",
//     name: "Marvin McKinney",
//     title: "Nutrition Coach",
//     imageUrl: coachOne,
//     startingPrice: 110,
//     maxPrice: 260,
//     specialty: "Nutrition Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "12",
//     name: "Darlene Robertson",
//     title: "Financial Coach",
//     imageUrl: coachThree,
//     startingPrice: 130,
//     maxPrice: 310,
//     specialty: "Financial Coach",
//     availability: "Popular",
//   },
//   {
//     id: "13",
//     name: "Jacob Jones",
//     title: "Wellness Coach",
//     imageUrl: coachOne,
//     startingPrice: 105,
//     maxPrice: 270,
//     specialty: "Wellness Coach",
//     availability: "New",
//   },
//   {
//     id: "14",
//     name: "Kristin Watson",
//     title: "Life Coach",
//     imageUrl: coachTwo,
//     startingPrice: 120,
//     maxPrice: 290,
//     specialty: "Life Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "15",
//     name: "Cameron Williamson",
//     title: "Nutrition Coach",
//     imageUrl: coachThree,
//     startingPrice: 125,
//     maxPrice: 310,
//     specialty: "Nutrition Coach",
//     availability: "Popular",
//   },
//   {
//     id: "16",
//     name: "Annette Black",
//     title: "Financial Coach",
//     imageUrl: coachOne,
//     startingPrice: 140,
//     maxPrice: 320,
//     specialty: "Financial Coach",
//     availability: "New",
//   },
//   {
//     id: "17",
//     name: "Floyd Miles",
//     title: "Wellness Coach",
//     imageUrl: coachTwo,
//     startingPrice: 135,
//     maxPrice: 310,
//     specialty: "Wellness Coach",
//     availability: "Popular",
//   },
//   {
//     id: "18",
//     name: "Jane Cooper",
//     title: "Life Coach",
//     imageUrl: coachThree,
//     startingPrice: 100,
//     maxPrice: 240,
//     specialty: "Life Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "19",
//     name: "Robert Fox",
//     title: "Nutrition Coach",
//     imageUrl: coachOne,
//     startingPrice: 110,
//     maxPrice: 280,
//     specialty: "Nutrition Coach",
//     availability: "New",
//   },
//   {
//     id: "20",
//     name: "Leslie Alexander",
//     title: "Financial Coach",
//     imageUrl: coachTwo,
//     startingPrice: 150,
//     maxPrice: 330,
//     specialty: "Financial Coach",
//     availability: "Popular",
//   },
//   {
//     id: "21",
//     name: "Arlene McCoy",
//     title: "Wellness Coach",
//     imageUrl: coachThree,
//     startingPrice: 120,
//     maxPrice: 290,
//     specialty: "Wellness Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "22",
//     name: "Ronnie Hart",
//     title: "Life Coach",
//     imageUrl: coachOne,
//     startingPrice: 130,
//     maxPrice: 300,
//     specialty: "Life Coach",
//     availability: "New",
//   },
//   {
//     id: "23",
//     name: "Savannah Nguyen",
//     title: "Nutrition Coach",
//     imageUrl: coachTwo,
//     startingPrice: 105,
//     maxPrice: 250,
//     specialty: "Nutrition Coach",
//     availability: "Popular",
//   },
//   {
//     id: "24",
//     name: "Courtney Lane",
//     title: "Financial Coach",
//     imageUrl: coachThree,
//     startingPrice: 145,
//     maxPrice: 340,
//     specialty: "Financial Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "25",
//     name: "Marlene Wells",
//     title: "Wellness Coach",
//     imageUrl: coachOne,
//     startingPrice: 115,
//     maxPrice: 260,
//     specialty: "Wellness Coach",
//     availability: "New",
//   },
//   {
//     id: "26",
//     name: "Jorge Long",
//     title: "Life Coach",
//     imageUrl: coachTwo,
//     startingPrice: 140,
//     maxPrice: 310,
//     specialty: "Life Coach",
//     availability: "Popular",
//   },
//   {
//     id: "27",
//     name: "Heidi Weaver",
//     title: "Nutrition Coach",
//     imageUrl: coachThree,
//     startingPrice: 100,
//     maxPrice: 270,
//     specialty: "Nutrition Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "28",
//     name: "Dennis Gilbert",
//     title: "Financial Coach",
//     imageUrl: coachOne,
//     startingPrice: 135,
//     maxPrice: 320,
//     specialty: "Financial Coach",
//     availability: "New",
//   },
//   {
//     id: "29",
//     name: "Miriam Welch",
//     title: "Wellness Coach",
//     imageUrl: coachTwo,
//     startingPrice: 130,
//     maxPrice: 300,
//     specialty: "Wellness Coach",
//     availability: "Popular",
//   },
//   {
//     id: "30",
//     name: "Wanda Frazier",
//     title: "Life Coach",
//     imageUrl: coachThree,
//     startingPrice: 110,
//     maxPrice: 250,
//     specialty: "Life Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "31",
//     name: "Salvador Chapman",
//     title: "Nutrition Coach",
//     imageUrl: coachOne,
//     startingPrice: 105,
//     maxPrice: 260,
//     specialty: "Nutrition Coach",
//     availability: "New",
//   },
//   {
//     id: "32",
//     name: "Melinda Schwartz",
//     title: "Financial Coach",
//     imageUrl: coachTwo,
//     startingPrice: 150,
//     maxPrice: 330,
//     specialty: "Financial Coach",
//     availability: "Popular",
//   },
//   {
//     id: "33",
//     name: "Felipe Ortega",
//     title: "Wellness Coach",
//     imageUrl: coachThree,
//     startingPrice: 125,
//     maxPrice: 290,
//     specialty: "Wellness Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "34",
//     name: "Marcos Richardson",
//     title: "Life Coach",
//     imageUrl: coachOne,
//     startingPrice: 130,
//     maxPrice: 310,
//     specialty: "Life Coach",
//     availability: "New",
//   },
//   {
//     id: "35",
//     name: "Darryl Curtis",
//     title: "Nutrition Coach",
//     imageUrl: coachTwo,
//     startingPrice: 100,
//     maxPrice: 250,
//     specialty: "Nutrition Coach",
//     availability: "Popular",
//   },
//   {
//     id: "36",
//     name: "Ismael Castro",
//     title: "Financial Coach",
//     imageUrl: coachThree,
//     startingPrice: 140,
//     maxPrice: 320,
//     specialty: "Financial Coach",
//     availability: "Top Rated",
//   },
//   {
//     id: "37",
//     name: "Kristopher Brady",
//     title: "Wellness Coach",
//     imageUrl: coachOne,
//     startingPrice: 115,
//     maxPrice: 270,
//     specialty: "Wellness Coach",
//     availability: "New",
//   },
// ];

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
