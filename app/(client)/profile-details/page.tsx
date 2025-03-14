"use client";

import React, { useState } from "react";
import Image from "next/image";
import coverImage from "@/public/img/profile-details/cover.png";
import profileImage from "@/public/img/profile-details/profile.png";
import Link from "next/link";
import ServiceCard from "./_components/ServiceCard";
import frameOne from "@/public/img/profile-details/frame-1.png";
import frameTwo from "@/public/img/profile-details/frame-2.png";
import frameThree from "@/public/img/profile-details/frame-3.png";
import frameFour from "@/public/img/profile-details/frame-4.png";
import frameFive from "@/public/img/profile-details/frame-5.png";
import frameSix from "@/public/img/profile-details/frame-6.png";
import Suggestedcoach from "../_components/_landing_page/shared/Suggestedcoach";
import { TestHeader, TestiData } from "../_components/_landing_page/shared/data/testiData";
import Testimonials from "../_components/_landing_page/shared/Testimonials";

export default function ProfileDetails() {
  const [activeTab, setActiveTab] = useState("Service facilities");

  const renderTabContent = () => {
    switch (activeTab) {
      case "Service facilities":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <ServiceCard
              icon={<Image src={frameOne} alt="Frame 1" />}
              title="Personalized Nutrition Plans"
              description="Tailored meal plans based on individual health goals, dietary preferences, and nutritional needs."
            />
            <ServiceCard
              icon={<Image src={frameTwo} alt="Frame 2" />}
              title="Weight Management Support"
              description="Guidance for healthy weight loss, gain, or maintenance, including strategies for sustainable results."
            />
            <ServiceCard
              icon={<Image src={frameThree} alt="Frame 3" />}
              title="Food Education and Awareness"
              description="Teaching clients about nutrient-dense foods, portion sizes, and how to read food labels effectively."
            />
            <ServiceCard
              icon={<Image src={frameFour} alt="Frame 4" />}
              title="Specialized Dietary Guidance"
              description="Support for specific needs like plant-based eating, gluten-free diets, or managing food intolerances and allergies."
            />
            <ServiceCard
              icon={<Image src={frameFive} alt="Frame 5" />}
              title="Performance Nutrition"
              description="Helping athletes and fitness enthusiasts optimize their diets for energy, endurance, and recovery."
            />
            <ServiceCard
              icon={<Image src={frameSix} alt="Frame 6" />}
              title="Digestive Health Improvement"
              description="Advice on foods and habits that enhance digestion, reduce bloating, and support gut health."
            />
          </div>
        );

      case "Pricing":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <ServiceCard
              icon={<Image src={frameOne} alt="Frame 1" />}
              title="Basic Package"
              description="Monthly consultation with basic meal planning - $100/month"
            />
            <ServiceCard
              icon={<Image src={frameTwo} alt="Frame 2" />}
              title="Premium Package"
              description="Weekly consultations with detailed planning and 24/7 support - $200/month"
            />
            <ServiceCard
              icon={<Image src={frameThree} alt="Frame 3" />}
              title="Single Session"
              description="One-time consultation with personalized advice - $50/session"
            />
          </div>
        );

      case "Certification":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <ServiceCard
              icon={<Image src={frameOne} alt="Frame 1" />}
              title="Certified Nutritionist"
              description="American Council on Exercise (ACE) Certified Nutrition Specialist"
            />
            <ServiceCard
              icon={<Image src={frameTwo} alt="Frame 2" />}
              title="Wellness Coach"
              description="National Board Certified Health & Wellness Coach (NBC-HWC)"
            />
            <ServiceCard
              icon={<Image src={frameThree} alt="Frame 3" />}
              title="Fitness Expert"
              description="NASM Certified Personal Trainer with Nutrition Specialization"
            />
          </div>
        );

      case "Rating":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <ServiceCard
              icon={<Image src={frameOne} alt="Frame 1" />}
              title="Overall Rating"
              description="4.9/5 based on 200+ client reviews"
            />
            <ServiceCard
              icon={<Image src={frameTwo} alt="Frame 2" />}
              title="Client Satisfaction"
              description="98% of clients reported achieving their wellness goals"
            />
            <ServiceCard
              icon={<Image src={frameThree} alt="Frame 3" />}
              title="Success Rate"
              description="95% client retention rate over 6-month programs"
            />
          </div>
        );

      case "Schedule":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <ServiceCard
              icon={<Image src={frameOne} alt="Frame 1" />}
              title="Weekday Sessions"
              description="Monday to Friday: 9:00 AM - 6:00 PM EST"
            />
            <ServiceCard
              icon={<Image src={frameTwo} alt="Frame 2" />}
              title="Weekend Availability"
              description="Saturday: 10:00 AM - 2:00 PM EST"
            />
            <ServiceCard
              icon={<Image src={frameThree} alt="Frame 3" />}
              title="Session Duration"
              description="60-minute standard sessions, 30-minute follow-ups"
            />
          </div>
        );

      case "Additional Skills":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <ServiceCard
              icon={<Image src={frameOne} alt="Frame 1" />}
              title="Mindfulness Training"
              description="Certified meditation and stress management instructor"
            />
            <ServiceCard
              icon={<Image src={frameTwo} alt="Frame 2" />}
              title="Fitness Programming"
              description="Specialized in functional fitness and mobility training"
            />
            <ServiceCard
              icon={<Image src={frameThree} alt="Frame 3" />}
              title="Holistic Wellness"
              description="Expertise in integrating mental and physical well-being"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <div className="relative">
        {/* Hero Banner Image */}
        <div className="w-full h-[150px] md:h-[250px] lg:h-[476px]  overflow-hidden px-10 my-10">
          <Image
            src={coverImage}
            alt="Profile Banner"
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>

        {/* Profile Content */}
        <div className="max-w-4xl mx-auto px-4 pb-8 container">
          {/* Profile Image + Info Section */}
          <div className="relative md:flex items-start gap-8 -mt-20 ml-10 md:ml-16 lg:ml-0 md:-mt-24 lg:-mt-36">
            {/* Profile Image */}
            <div className="relative z-10">
              <Image
                src={profileImage}
                alt="Profile Picture"
                className="w-[100px] h-[100px] md:w-[150px] md:h-[150px] lg:w-[280px] lg:h-[280px] rounded-full border-4 border-white"
              />
            </div>

            {/* Profile Info */}
            <div className="flex-1  md:pt-24 lg:pt-36 flex items-start justify-between">
              <div>
                <h1 className="text-[24px] md:text-[40px] font-normal dmSerif text-[#004D49]">
                  Jerome Bell
                </h1>
                <p className="text-gray-600 text-[18px] font-normal inter">
                  Wellness coach
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-[18px] font-normal inter dmSerif text-[#06000F]">
                    Top Rated
                  </span>
                </div>
              </div>

              <div className="text-right">
                <button>
                  <Link
                    href="/"
                    className="px-[28px] py-3  bg-[#004D49] rounded-[100px] font-medium text-white hover:bg-[#004D49]/90 transition-all duration-300 ease-in-out "
                  >
                    Hire Coach
                  </Link>
                </button>

                <div className="mt-6">
                  <p className="text-[#58545E] text-[18px] lg:text-[24px] leading-[180%]  font-medium inter">
                    $100 - $200
                  </p>
                  <p className="text-[#58545E] text-[18px] md:text-[20px] lg:text-[24px] leading-[180%]  font-medium inter">
                    Instant/Monthly
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="mt-8">
            <h2 className="text-[32px] font-medium mb-4 dmSerif text-[#06000F]">
              About Us
            </h2>
            <p className="text-[#58545E] text-[18px] leading-[180%]  font-normal inter">
              I&apos;m Jerome Bell, a certified wellness coach with 8 years of
              experience helping individuals like you lead healthier, more
              balanced lives. My approach combines proven techniques in
              mindfulness, nutrition, fitness, and stress management to create
              personalized solutions that work for your unique lifestyle.
            </p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-[#F5F5F5] py-[120px]">
        <div className=" mx-auto px-4 pb-8 container ">
          <div className="border-b border-gray-200">
            <nav className="flex flex-col md:flex-row gap-8 inter text-lg  font-medium">
              {[
                "Service facilities",
                "Pricing",
                "Certification",
                "Rating",
                "Schedule",
                "Additional Skills",
              ].map((tab) => (
                <button
                  key={tab}
                  className={`py-4 px-1 border-b-2 transition-all ${
                    activeTab === tab
                      ? "border-[#004D49] text-[#004D49] font-medium"
                      : "border-transparent text-[#58545E] hover:border-[#004D49] hover:text-[#004D49]"
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Dynamic Tab Content */}
          {renderTabContent()}
        </div>
      </div>
      <div>
      <Testimonials testimonials={TestiData} TestHeader = {TestHeader}></Testimonials>
      </div>
      <div className="bg-[#E6EDED]">
      <Suggestedcoach/>

      </div>
    </div>
  );
}
