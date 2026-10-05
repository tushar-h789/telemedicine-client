"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Clock } from "lucide-react";

import CountdownComponent from "./countdown";
import renewalService from "@/src/redux/features/coach-api/renewalService";
import React from "react";

interface Schedule {
  frequency: string;  
}
interface ServiceDocument {
  type: string;
  file_path: string;
}

interface ServiceCardProps{
  id: number;
  schedules: Schedule[];
  service_document: ServiceDocument[];
  endDate: Date | null;
  duration: number;
  service_provider_name: string;
  category: string;
  descriptions: string;
  price: number;
}

export default function ServiceCard({ coach }: { coach: ServiceCardProps }) {
  const router = useRouter();
  const [serviceId, setServiceId] = React.useState<number>(0);
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

// const { data,isLoading } = renewalService.useRenewServiceQuery(serviceId);
//data is not used so i comment it out
const { isLoading } = renewalService.useRenewServiceQuery(serviceId);

  // If frequency is MONTHLY, don't render the service card
  if (coach.schedules?.[0]?.frequency === "MONTHLY") {
    return null;
  }
  const thumbnailDoc = coach?.service_document?.find(
    (doc: {type:string}) => doc.type === "thumbnail"
  );

  const handleHireClick = () => {
    router.push(`/hire-service/${coach.id}`);
  };



  const nowDate = new Date();
const isPastAppoint = (coach?.endDate && coach?.endDate < nowDate) || coach?.endDate === null;


if (isLoading) return <p>Loading...</p>;

const handleRenew = (id: number) => { 
  setServiceId(id)
}


  return (
    <div className={`bg-white hover:bg-[#F2FFF7] ${isPastAppoint ? "hover:bg-[#fff2f2]":""} flex flex-col rounded-lg shadow-sm p-4 hover:shadow-md transition-all`}>
      <div className="relative w-full h-48 mb-4 ">
        <Image
          src={`${imageUrl}/public/storage/documents/${encodeURIComponent(
            thumbnailDoc?.file_path
          )}`}
          alt={coach?.service_provider_name || "service profie"}
          width={100}
          height={100}
          className="object-cover rounded-lg w-full h-full"
        />
      </div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-[#1A1816] font-medium flex items-center gap-2 leading-[180%]">
          <Clock className="w-4 h-4" /> {coach.duration} Minutes
        </span>
          <CountdownComponent endDate={coach?.endDate} />
      </div>
      <div>
        <div className="flex justify-between">
          <h3 className="text-xl font-semibold mb-2">
            {coach.service_provider_name}
          </h3>
          <p className="text-[#004D49] bg-gray-200 text-sm mb-2 inline px-3 py-1 rounded-full font-medium">
            {coach.category}
          </p>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 mt-2">
          {coach.descriptions}
        </p>
      </div>
      <div className="flex flex-1 justify-between items-end mt-8 ">
        {isPastAppoint ? (
          <div className="w-full">
            <button
              onClick={()=> handleRenew(coach?.id)}
              className="w-full cursor-pointer bg-[#094d00c9] text-white px-4 py-2 rounded-lg hover:bg-[#094d00c9]/90"
            >
              Renewal Service
            </button>
          </div>
        ) : (
          <div className="flex  gap-6 w-full">
            <button
              onClick={handleHireClick}
              className="flex-1 w-full cursor-pointer bg-[#004D49] text-white px-4 py-2 rounded-lg hover:bg-[#004D49]/90"
            >
              Book Now ${coach.price}
            </button>
            
          </div>
        )}
      </div>
    </div>
  );
}
