"use client";

import React from "react";
import Image from "next/image";

import {  useRouter } from "next/navigation";

interface Schedule {
  frequency: string;
}

interface ServiceDocument {
  type: string;
  file_path: string;
}

export interface Coach {
  id: number;
  service_provider_name: string;
  price: number;
  schedules: Schedule[];
  category: string;
  descriptions: string;
  total_slot: number;
  duration: number;
  service_document?: ServiceDocument[];
}

export default function CoachPlan({ coach }: { coach: Coach }) {

  // const { id } = useParams();
  const router = useRouter();
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const thumbnailDoc = coach.service_document?.find(
(doc: { type: string }) => doc.type === "thumbnail"
  );

  const handleSubscribe = () => {
    router.push(`/coach-hire-monthly/${coach.id}`);
  };


  return (
    <div>
      <div className="h-full">
        <div className=" w-full flex flex-col justify-between h-full mx-auto bg-white rounded-2xl p-4 lg:p-6 shadow-sm">
          <div className="">
            <div className="flex items-center justify-between mb-4">
              <div className="max-w-[70%]">
                <div className=" overflow-hidden">
                  <h3 className="text-xl lg:text-2xl font-semibold text-[#070707] ">
                    {coach.service_provider_name}
                  </h3>
                </div>
                <p className="text-xl lg:text-2xl font-bold">
                  ${coach.price}{" "}
                  <span className="text-gray-600 text-base md:text-lg">
                    /{coach?.schedules?.map((freq) => freq?.frequency )}
                  </span>
                </p>
              </div>
              <div className="relative w-12 h-12  rounded-full overflow-hidden">
                <Image
                  src={`${imageUrl}/public/storage/documents/${thumbnailDoc?.file_path}`}
                  alt={coach.service_provider_name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

            <h4 className="text-lg md:text-xl font-semibold mb-2">
              {coach.category}
            </h4>
            <p className="text-gray-600 text-sm mb-6">{coach.descriptions}</p>

            <ul className="space-y-3 md:space-y-4 mb-6">
              <li className="flex items-center gap-2 lg:gap-3">
                <svg
                  className="w-4 h-4 md:w-5 md:h-5 text-[#004D49]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm md:text-base text-gray-600">
                  {coach.total_slot} Sessions per month
                </span>
              </li>
              <li className="flex items-center gap-2 md:gap-3">
                <svg
                  className="w-4 h-4 md:w-5 md:h-5 text-[#004D49]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm md:text-base text-gray-600">
                  Session Duration {coach.duration} Minutes
                </span>
              </li>
              <li className="flex items-center gap-2 md:gap-3">
                <svg
                  className="w-4 h-4 md:w-5 md:h-5 text-[#004D49]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm md:text-base text-gray-600">
                  Recording system
                </span>
              </li>
              <li className="flex items-center gap-2 md:gap-3">
                <svg
                  className="w-4 h-4 md:w-5 md:h-5 text-[#004D49]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm md:text-base text-gray-600">
                  Mental Health Tips
                </span>
              </li>
            </ul>
          </div>

          <button
            onClick={handleSubscribe}
            className="w-full cursor-pointer bg-[#004D49] text-white py-2 rounded-full text-base md:text-lg font-medium hover:bg-[#004D49]/90 transition-all"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
