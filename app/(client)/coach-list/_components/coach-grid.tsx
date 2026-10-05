// components/CoachGrid.tsx
import React from "react";
import { CoachCard } from "./coach-card";
import Pagination from "./pagination";
// import { CoachProps } from "@/app/interface/coase";

interface CoachGridProps {
  coaches: {
    id: string;
    name: string;
    specialty: string;
    experience: number;
    rating: number;
    image: string;
    availability: string | null;
  }[];
}

export const CoachGrid: React.FC<CoachGridProps> = ({
  coaches,
}) => {

  
  const [currentPage, setCurrentPage] = React.useState(1);
  const coachesPerPage = 18;
  const totalPages = Math.ceil(coaches.length / coachesPerPage);

  const startIndex = (currentPage - 1) * coachesPerPage;
  const endIndex = startIndex + coachesPerPage;
  const currentCoaches = coaches.slice(startIndex, endIndex);

  return (
    <div className="w-full">
      <div className="text-md inter text-[#4A4C56] font-medium mb-4">
        Showing {startIndex + 1}-{Math.min(endIndex, coaches.length)} of{" "}
        {coaches.length} results
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-b border-[#E6E6E6] pb-5">
        {currentCoaches.map((coach,index) => (
          <CoachCard 
            key={index}
            coach={coach}
          />
        ))}
      </div>
      <div className="mb-14">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};
