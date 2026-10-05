"use client";

import React from "react";
import { useParams } from "next/navigation";
import {
  useGetOneCoachQuery,
  useGetCoachDetailsQuery,
} from "@/src/redux/api/allCoachApi";
import Image from "next/image";
// import coverImage from "@/public/img/profile-details/cover.png";
// import profileImage from "@/public/img/profile-details/profile.png";
import Link from "next/link";
import ServiceCard from "../_components/ServiceCard";
// import Testimonials from "../../_components/_landing_page/shared/Testimonials";
import Suggestedcoach from "../../../(public)/_landing_page/shared/Suggestedcoach";
import CoachPlan from "../_components/coach-plan";
import Loading from "@/app/loading";



export default function ProfileDetails() {
  const { id } = useParams();
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const { data: coachDetails, isLoading } = useGetCoachDetailsQuery(id);
  const { data: oneCoach } = useGetOneCoachQuery(id);

  const coachs = coachDetails?.data;


  if (typeof window !== "undefined") {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  if (isLoading) {
    return <Loading />;
  }
  // encodeURIComponent(schedule?.avater || '')
  return (
    <div>
      <div className="relative">
        <div className="w-full h-[150px] md:h-[250px] lg:h-[476px] overflow-hidden px-10 my-10">
          <Image
            src={`${imageUrl}/public/storage/banner/${encodeURIComponent(
              oneCoach?.banner || ""
            )}`}
            alt="Profile Banner"
            className="w-full h-full object-cover rounded-3xl"
            width={1920}
            height={476}
            unoptimized
            crossOrigin="anonymous"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 pb-8 container">
          <div className="relative md:flex items-start gap-8 -mt-20 ml-10 md:ml-16 lg:ml-0 md:-mt-24 lg:-mt-36">
            <div className="relative z-10">
              <Image
                src={`${imageUrl}/public/storage/avatar/${encodeURIComponent(
                  oneCoach?.avatar || ""
                )}`}
                alt="Profile Picture"
                width={280}
                height={280}
                className="w-[100px] h-[100px] md:w-[150px] md:h-[150px] lg:w-[280px] lg:h-[280px] rounded-full border-4 border-white object-cover"
                unoptimized
                crossOrigin="anonymous"
              />
            </div>

            {/* Profile Info */}
            <div className="flex-1 md:pt-24 lg:pt-36 flex items-start justify-between">
              <div>
                <h1 className="text-[24px] md:text-[40px] font-normal dmSerif text-[#004D49]">
                  {oneCoach?.name || "Jerome Bell"}
                </h1>
                <p className="text-gray-600 text-[18px] font-normal inter flex gap-2">
                  {oneCoach?.categories?.map((category, index) => (
                    <span key={index}>
                      {category}
                      {index !== oneCoach.categories.length - 1 && ", "}
                    </span>
                  )) || "Wellness coach"}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-[18px] font-normal inter dmSerif text-[#06000F]">
                    {oneCoach?.availability || "Top Rated"}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <button>
                  <Link
                    href="#availableService"
                    className="px-[28px] py-3 bg-[#004D49] rounded-[100px] font-medium text-white hover:bg-[#004D49]/90 transition-all duration-300 ease-in-out"
                  >
                    Hire Coach
                  </Link>
                </button>

                <div className="mt-6">
                  <p className="text-[#58545E] text-[18px] lg:text-[24px] leading-[180%] font-medium inter">
                    ${oneCoach?.min_price} - ${oneCoach?.max_price}
                  </p>
                  <p className="text-[#58545E] text-[18px] md:text-[20px] lg:text-[24px] leading-[180%] font-medium inter">
                    Instant/Monthly
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="mt-8">
            <h2 className="lg:text-[48px] md:text-[36px] text-[28px] leading-[130%]  lg:mb-6 mb-4 dmSerif text-[#004D49]">
              About Us
            </h2>
            <p className="text-[#58545E] md:text-[18px] text-base leading-[180%] font-normal inter">
              {`I'm ${oneCoach?.name || "Jerome Bell"}, a certified ${
                oneCoach?.categories
                  ?.map(
                    (category, index) =>
                      `${category}${
                        index !== oneCoach.categories?.length - 1 ? ", " : ""
                      }`
                  )
                  .join("") || "wellness coach"
              } with extensive experience helping individuals like you lead healthier, more balanced lives. My approach combines proven techniques to create personalized solutions that work for your unique lifestyle.`}
            </p>
          </div>
        </div>
      </div>

      <div>
        <div
          className="bg-[#F5F5F5] lg:py-[100px] md:py-[80px] py-[60px]"
          id="availableService"
        >
          <div className="container mx-auto px-4">
            <div className="md:max-w-[636px] lg:mb-12 md:mb-10 mb-8">
              <h2 className="lg:text-[48px] md:text-[36px] text-[28px] leading-[130%]  mb-4 dmSerif text-[#004D49]">
                Available Services
              </h2>
              <p className="text-[#58545E] md:text-[18px] text-base leading-[180%] font-normal inter">
                Discover holistic sessions crafted to help you reduce stress,
                build healthy habits, and achieve balance in daily life.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coachs?.map((coach) => (
                <ServiceCard
                  key={coach.id}
                  coach={coach}
                  // {...coach}
                />
              ))}
            </div>
          </div>
        </div>
        {/* coach plan */}
        <div className="container mx-auto lg:py-[100px] md:py-[80px] py-[60px]">
          <div className="md:max-w-[636px] lg:mb-12 md:mb-10 mb-8">
            <h3 className="text-base font-medium text-[#06000F] mb-2">
              Subscribe
            </h3>
            <h2 className="lg:text-[48px] md:text-[36px] text-[28px] leading-[120%]  mb-4 dmSerif text-[#004D49]">
              Choose a Coaching Plan That Fits Your Lifestyle
            </h2>
            <p className="text-[#5E5E5E] md:text-lg text-base">
              Subscribe to a monthly plan and connect with expert coaches to
              reach your personal goals.
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:gap-6 gap-4 h-full ">
            {coachs?.map(
              (coach) =>
                coach.schedules?.[0]?.frequency === "MONTHLY" && (
                  <CoachPlan key={coach.id} coach={coach} />
                )
            )}
          </div>
        </div>
        {/* <Testimonials
          testimonials={TestiData}
          TestHeader={TestHeader}
        ></Testimonials> */}
      </div>
      <div className="bg-[#E6EDED]">
        <Suggestedcoach />
      </div>
    </div>
  );
}
