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
}

export const CoachFilters: React.FC<CoachFiltersProps> = ({
  onFilterChange,
}) => {
  const [filters, setFilters] = React.useState({
    minPrice: 0,
    maxPrice: 1000,
    location: "",
    serviceType: [] as string[],
    gender: [] as string[],
    rating: "All",
  });

  // Add useEffect to initialize filters from URL
  React.useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const urlFilters = {
      minPrice: Number(searchParams.get("minPrice")) || 0,
      maxPrice: Number(searchParams.get("maxPrice")) || 1000,
      location: searchParams.get("location") || "",
      serviceType: searchParams.getAll("serviceType"),
      gender: searchParams.getAll("gender"),
      rating: (searchParams.get("rating") as typeof filters.rating) || "All",
    };
    setFilters(urlFilters);
    onFilterChange(urlFilters);
  }, []);

  // Handle price range changes
  const handlePriceChange = (values: number[]) => {
    const [min, max] = values;
    setFilters((prev) => ({
      ...prev,
      minPrice: min,
      maxPrice: max,
    }));
    updateFilters({ minPrice: min, maxPrice: max });
  };

  // Handle location changes
  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      location: e.target.value,
    }));
    updateFilters({ location: e.target.value });
  };

  // Handle service type changes
  const handleServiceTypeChange = (type: string, checked: boolean) => {
    const updatedTypes = checked
      ? [...filters.serviceType, type]
      : filters.serviceType.filter((t) => t !== type);

    setFilters((prev) => ({
      ...prev,
      serviceType: updatedTypes,
    }));
    updateFilters({ serviceType: updatedTypes });
  };

  // Handle gender changes
  const handleGenderChange = (gender: string, checked: boolean) => {
    const updatedGenders = checked
      ? [...filters.gender, gender]
      : filters.gender.filter((g) => g !== gender);

    setFilters((prev) => ({
      ...prev,
      gender: updatedGenders,
    }));
    updateFilters({ gender: updatedGenders });
  };

  // Handle rating changes
  const handleRatingChange = (rating: string, checked: boolean) => {
    if (checked) {
      const newRating = rating as "All" | "Regular" | "Top-rated";
      setFilters((prev) => ({
        ...prev,
        rating: newRating,
      }));
      updateFilters({ rating: newRating });
    }
  };

  // Modify updateFilters to update URL
  const updateFilters = React.useCallback(
    debounce((newFilters: Partial<typeof filters>) => {
      const updatedFilters = { ...filters, ...newFilters };
      onFilterChange(updatedFilters);

      // Update URL
      const searchParams = new URLSearchParams();

      if (updatedFilters.minPrice > 0)
        searchParams.set("minPrice", updatedFilters.minPrice.toString());
      if (updatedFilters.maxPrice < 1000)
        searchParams.set("maxPrice", updatedFilters.maxPrice.toString());
      if (updatedFilters.location)
        searchParams.set("location", updatedFilters.location);
      updatedFilters.serviceType.forEach((type) =>
        searchParams.append("serviceType", type)
      );
      updatedFilters.gender.forEach((g) => searchParams.append("gender", g));
      if (updatedFilters.rating !== "All")
        searchParams.set("rating", updatedFilters.rating);

      // Update URL without page reload
      const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
      window.history.pushState({}, "", newUrl);
    }, 300),
    [filters]
  );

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
        <div>
          <h3 className="text-base inter text-[#222222] font-medium mb-2">
            Location
          </h3>
          <div className="relative flex items-center">
            <Input
              placeholder="Enter post code"
              className="pl-8 inter text-base text-[#888888] rounded-full"
              value={filters.location}
              onChange={handleLocationChange}
            />
            <MapPin className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
          </div>
        </div>

        {/* Price */}
        <Card className="transParent-bg rounded-2xl p-4 border-[#E0E0E0]">
          <CardHeader className="text-base inter text-[#222222] font-medium mb-2">
            Price
          </CardHeader>
          <Slider
            defaultValue={[filters.minPrice, filters.maxPrice]}
            max={500}
            step={10}
            onValueChange={handlePriceChange}
            className="my-6"
          />
          <div className="flex items-center justify-between">
            <div>
              <span className="inter text-base font-normal text-[#58545E]">
                From
              </span>
              <div className="border border-[#777980] rounded-full px-4 py-1 mt-1">
                ${filters.minPrice}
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
                ${filters.maxPrice}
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
              <AccordionTrigger>Service Type</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  {[
                    "Life Coach",
                    "Financial Coach",
                    "Wellness Coach",
                    "Nutrition Coach",
                  ].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type.toLowerCase().replace(" ", "-")}
                        checked={filters.serviceType.includes(type)}
                        onCheckedChange={(checked) =>
                          handleServiceTypeChange(type, checked as boolean)
                        }
                      />
                      <label
                        htmlFor={type.toLowerCase().replace(" ", "-")}
                        className="text-sm"
                      >
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Card>

          {/* Gender */}
          <Card className="transParent-bg rounded-2xl p-4 border-[#E0E0E0] my-4">
            <AccordionItem value="gender">
              <AccordionTrigger>Gender</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="male"
                      checked={filters.gender.includes("Male")}
                      onCheckedChange={(checked) =>
                        handleGenderChange("Male", checked as boolean)
                      }
                    />
                    <label htmlFor="male" className="text-sm">
                      Male
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="female"
                      checked={filters.gender.includes("Female")}
                      onCheckedChange={(checked) =>
                        handleGenderChange("Female", checked as boolean)
                      }
                    />
                    <label htmlFor="female" className="text-sm">
                      Female
                    </label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Card>

          {/* Rating */}
          <Card className="transParent-bg rounded-2xl p-4 border-[#E0E0E0] my-4">
            <AccordionItem value="rating">
              <AccordionTrigger>Rating</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  {["All", "Regular", "Top-rated"].map((ratingOption) => (
                    <div
                      key={ratingOption}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={ratingOption.toLowerCase()}
                        checked={filters.rating === ratingOption}
                        onCheckedChange={(checked) =>
                          handleRatingChange(ratingOption, checked as boolean)
                        }
                      />
                      <label
                        htmlFor={ratingOption.toLowerCase()}
                        className="text-sm"
                      >
                        {ratingOption}
                      </label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Card>
        </Accordion>
      </div>
    </div>
  );
};

// Helper function for debouncing
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
