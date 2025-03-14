"use client";

import React, { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Image from "next/image";
import logo from "./../../../../public/Frame.png";

const CoachServiceFormPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div className="w-full min-h-screen bg-gray-100 overflow-hidden py-10 px-4 sm:px-6 md:px-8 lg:px-10">
      <div className="relative max-w-[1000px] mx-auto p-6 md:p-8 bg-white shadow-lg rounded-lg space-y-6">
        {/* Fill up This Information */}
        <div>
          <h2 className="text-2xl md:text-[32px] font-normal text-[#004D49]">
            Fill up This Information
          </h2>
          <div className="mt-5">
            <label className="block text-lg font-normal text-[#06000F] mb-2">
              Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-100"
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="mt-4">
            <label className="block text-lg font-normal text-[#06000F] mb-2">
              Descriptions
            </label>
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-100"
              placeholder="About your information"
              rows={4}
              required
            ></textarea>
          </div>
        </div>

        {/* Select Your Schedule */}
        <div>
          <h2 className="text-2xl md:text-[32px] font-normal text-[#004D49]">
            Select Your Schedule
          </h2>
          <div className="mt-4 relative">
            <label className="block text-lg font-normal text-[#06000F] mb-2">
              Date
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-100 pr-10"
              placeholder="When you are available"
              value={selectedDate ? selectedDate.toLocaleDateString() : ""}
              readOnly
              required
            />
            <FaCalendarAlt
              className="absolute right-3 top-[69%] transform -translate-y-[50%] text-gray-500 cursor-pointer"
              onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
            />
            {isDatePickerOpen && (
              <div className="absolute right-0  mt-2 z-50 bg-white shadow-md p-2 rounded">
                <DatePicker
                  selected={selectedDate}
                  onChange={(date: Date | null) => {
                    setSelectedDate(date);
                    setIsDatePickerOpen(false);
                  }}
                  inline
                />
              </div>
            )}
          </div>
        </div>

        {/* Add Certificate */}
        <div>
          <h2 className="text-2xl md:text-[32px] font-normal text-[#004D49]">
            Add Certificate
          </h2>
          <div className="mt-4">
            <label className="block text-lg font-normal text-[#06000F] mb-2">
              Certification
            </label>
            <input
              type="file"
              className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-100"
            />
          </div>
        </div>

        {/* Pricing Plan */}
        <div>
          <h2 className="text-2xl md:text-[32px] font-normal text-[#004D49]">
            Pricing Plan
          </h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-lg font-normal text-[#06000F] mb-2">
                Duration
              </label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-100">
                <option>Monthly</option>
                <option>Yearly</option>
              </select>
            </div>
            <div>
              <label className="block text-lg font-normal text-[#06000F] mb-2">
                Price
              </label>
              <input
                type="number"
                className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-100"
                placeholder="Enter price"
                required
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row justify-end gap-4">
          <button className="px-6 py-3 border border-[#004D49] text-[#004D49] rounded-3xl transition-all duration-300 hover:bg-[#004D49] hover:text-white">
            Back
          </button>
          <button
            onClick={() => setIsPopupOpen(true)}
            className="px-6 py-3 bg-[#004D49] text-white rounded-3xl transition-all duration-300 hover:bg-[#163026]"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Popup (Modal) */}
      {isPopupOpen && (
        <div className="fixed inset-0 flex items-center justify-center  bg-[rgba(4,8,35,0.34)]">
          <div className="bg-white p-6 rounded-lg shadow-lg sm:w-[90%] lg:w-[580px] relative text-center">
            <div className="mb-4 flex justify-center items-center">
              <Image src={logo} alt="Logo" />
            </div>
            <h3 className="text-[32px] dbSerif font-semibold mb-2">
              Verification in Progress
            </h3>
            <p className="text-[#58545E] inter text-lg mb-4">
              You&apos;ll receive an email once your verification is complete,
              whether approved or requires further action.
            </p>
            <button
              onClick={() => setIsPopupOpen(false)}
              className="bg-[#004D49] text-white px-4 py-2 rounded"
            >
              Done
            </button>
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoachServiceFormPage;
