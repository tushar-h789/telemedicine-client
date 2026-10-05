// components/CoachFilters.tsx
import React from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin, SlidersHorizontal } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";

interface CoachFilters {
  priceRange: [number, number];
  location?: string;
  serviceTypes: string[];
  gender?: ("Male" | "Female")[];
  rating?: "All" | "Regular" | "Top-rated";
}

interface CoachFiltersProps {
  onFilterChange: (filters: CoachFilters) => void;
  selectedCategories: string[];
  selectedGender: string[];
  toggleCategory: (id: string) => void;
  toggleGender: (gender: string) => void;
  priceRange: [number, number];
  setPriceRange: React.Dispatch<React.SetStateAction<[number, number]>>;
}

export const CoachFilters: React.FC<CoachFiltersProps> = ({
  selectedCategories,
  toggleCategory,
  selectedGender,
  toggleGender,
  priceRange,
  setPriceRange
}) => {

  // console.log(priceRange)

  const coachOptions = [
    { id: "Life Coach", label: "Life Coach" },
    { id: "Financial Coach", label: "Financial Coach" },
    { id: "Wellness Coach", label: "Wellness Coach" },
    { id: "Nutrition Coach", label: "Nutrition Coach" },
  ];

  const genderOptions = ["Male", "Female"];

  // console.log(selectedCategories, "slkdf ced cate");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-4">
        <h2 className="dmSerif text-[32px] font-normal text-[#4A4C56] leading-[40px]">
          Filter
        </h2>

        <SlidersHorizontal className="w-6 h-6 text-[#4A4C56]" />
      </div>

      <div className="space-y-4">
        {/* Location */}
        <div className="">
          <h3 className="text-base inter text-[#222222] font-medium mb-2">
            Location
          </h3>
          <div className="relative flex items-center">
            <Input
              placeholder="Enter post code"
              className="pl-8 inter text-base text-[#888888] rounded-full"
            />

            <MapPin className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
          </div>
        </div>

        {/* Price */}
        <Card className="transParent-bg rounded-2xl p-4 border-[#E0E0E0] ">
          <CardHeader className="text-base inter text-[#222222] font-medium mb-2">
            Price
          </CardHeader>

          <Slider
            defaultValue={[0, 2000]}
            max={2000}
            step={10}
            onValueChange={(values) =>
              setPriceRange(values as [number, number])
            }
            className="my-6"
          />
          <div className="flex items-center justify-between">
            <div>
              <span className="inter text-base font-normal text-[#58545E]">
                From
              </span>
              <div className="border border-[#777980] rounded-full px-4 py-1 mt-1">
                ${priceRange[0]}
              </div>
            </div>
            <div className="mx-2 inter text-base font-normal text-[#58545E]">
              to
            </div>
            <div>
              <span className="inter text-base font-normal text-[#58545E]">
                To
              </span>
              <div className="border border-[#777980] rounded-full px-4 py-1 mt-1">
                ${priceRange[1]}
              </div>
            </div>
          </div>
        </Card>

        <Accordion
          type="multiple"
          className="w-full"
          defaultValue={["service-type", "gender", "rating"]}
        >
          {/* Service Type */}
          <Card className="transParent-bg rounded-2xl p-4 border-[#E0E0E0]">
            <AccordionItem value="service-type">
              <AccordionTrigger className="text-lg inter text-[#06000F] font-medium mb-2 hover:no-underline hover:text-[#004D49] cursor-pointer">
                Service Type
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 text-base inter text-[#58545E] font-normal leading-[24px]">
                  {coachOptions.map((coach) => (
                    <div key={coach.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={coach.id}
                        checked={selectedCategories.includes(coach.id)}
                        onCheckedChange={() => toggleCategory(coach.id)}
                      />
                      <label
                        htmlFor={coach.id}
                        className="text-sm cursor-pointer"
                      >
                        {coach.label}
                      </label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Card>

          {/* Rating and Reviews */}
          <Card className="transParent-bg rounded-2xl p-4 border-[#E0E0E0] my-4">
            <AccordionItem value="gender">
              <AccordionTrigger className="text-lg inter text-[#06000F] font-medium mb-2 hover:no-underline hover:text-[#004D49] cursor-pointer">
                Gender
              </AccordionTrigger>
              <AccordionContent>
                <div
                  className="space-y-4 text-base inter text-[#58545E] font-normal leading-[24px]"
                >
                  {genderOptions.map((gender) => (
                    <div key={gender} className="flex items-center space-x-2">
                      <Checkbox
                        id={gender}
                        checked={selectedGender.includes(gender)}
                        onCheckedChange={() => toggleGender(gender)}
                      />
                      <label htmlFor={gender} className="text-sm">
                        {gender}
                      </label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Card>

          <Card className="transParent-bg rounded-2xl p-4 border-[#E0E0E0] my-4 ">
            <AccordionItem value="rating">
              <AccordionTrigger className="text-lg inter text-[#06000F] font-medium mb-2 hover:no-underline hover:text-[#004D49] cursor-pointer">
                Rating and Reviews
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 text-base inter text-[#58545E] font-normal leading-[24px]">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="all" />
                    <label htmlFor="all" className="text-sm">
                      All
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="regular" />
                    <label htmlFor="regular" className="text-sm">
                      Regular
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="top-rated" />
                    <label htmlFor="top-rated" className="text-sm">
                      Top-rated
                    </label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Card>
        </Accordion>
      </div>
    </div>
  );
};
