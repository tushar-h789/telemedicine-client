// components/CoachCard.tsx
import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CoachProps } from "@/app/interface/coase";


export const CoachCard: React.FC<CoachProps> = ({
  name,
  imageUrl,
  startingPrice,
  maxPrice,
  specialty,
  availability,
}) => {
  return (
    <div className="overflow-hidden h-full transition-all duration-200 hover:shadow-md group relative">
      <div className="relative w-full aspect-[4/3]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-[1]"></div>
        <Image
          src={imageUrl}
          alt={`${name} - ${specialty}`}
          className="object-cover object-center"
          // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {availability && (
          <div className="absolute top-4 left-4">
            <Badge
              variant="secondary"
              className="bg-white text-[#58545E] font-medium text-sm px-3 py-1 rounded-full"
            >
              {availability}
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4 absolute bottom-0 left-0 w-full z-10">
        <div className="space-y-2 text-white inter">
          <div className="text-sm font-normal inter leading-[22px]">
            Starting from ${startingPrice} - ${maxPrice}
          </div>
          <h3 className="font-medium inter text-2xl ">{name}</h3>
          <p className="text-base inter font-normal leading-7 ">{specialty}</p>
        </div>
      </div>
    </div>
  );
};
