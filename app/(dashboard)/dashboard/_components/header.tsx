"use client";

import React, { useState, useRef, useEffect } from "react";
import { MdNotifications, MdChat } from "react-icons/md";
import { FaCaretDown, FaHeadset } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [userRole, setUserRole] = useState(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // const userRole = localStorage.getItem("userRole");
  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    setUserRole(userRole);
    // Simulate loading delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleOptionClick = () => {
    setIsOpen(false);
  };

  return (
    <div className="flex justify-center items-end px-8 relative z-50">
      <div className="flex items-center gap-4">
        {isLoading ? (
          // Loading skeleton
          <div className="flex items-center gap-4">
            <div className="w-6 h-6 rounded-full bg-gray-300 animate-pulse"></div>
            <div className="w-6 h-6 rounded-full bg-gray-300 animate-pulse"></div>
            <div className="w-20 h-8 rounded-md bg-gray-300 animate-pulse"></div>
            <div className="w-12 h-12 rounded-full bg-gray-300 animate-pulse"></div>
          </div>
        ) : (
          <>
            {/* Chat & Notification Icons */}
            <MdNotifications className="text-xl cursor-pointer" />
            <MdChat className="text-xl cursor-pointer" />

            {/* Wallet Display */}
            <div className="bg-white px-4 py-1 rounded-md shadow-md text-black font-semibold">
              $500
            </div>

            {/* Profile Image with Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
              >
                <Image
                  src="/profile.png"
                  alt="Profile"
                  width={50}
                  height={50}
                />
                <FaCaretDown
                  className={`text-gray-600 text-sm transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </div>

              {/* Dropdown Menu */}
              {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg p-2 transition-all duration-300 transform origin-top-right">
                  <div className="relative">
                    {/* Arrow pointer */}
                    <div className="absolute -top-2 right-4 w-4 h-4 bg-white transform rotate-45"></div>

                    <ul className="text-black relative bg-white">
                      <li
                        onClick={handleOptionClick}
                        className="px-4 py-2 hover:bg-gray-100 rounded-md transition-colors duration-200 cursor-pointer flex items-center gap-2"
                      >
                        <CgProfile className="text-gray-600 text-lg" />
                        <Link
                          className="inter text-sm w-full"
                          href="/dashboard/admin-coach-profile"
                          // href={
                          //   userRole === "admin" || userRole === "coach"
                          //     ? `/dashboard/${userRole}-profile`
                          //     : "/profile-details"
                          // }
                        >
                          Profile
                        </Link>
                      </li>
                      <li
                        onClick={handleOptionClick}
                        className="px-4 py-2 hover:bg-gray-100 rounded-md transition-colors duration-200 cursor-pointer flex items-center gap-2"
                      >
                        <IoSettingsOutline className="text-gray-600 text-lg" />
                        <Link
                          className="inter text-sm w-full"
                          href="/dashboard/settings"
                        >
                          Settings
                        </Link>
                      </li>
                      <li
                        onClick={handleOptionClick}
                        className="px-4 py-2 hover:bg-gray-100 rounded-md transition-colors duration-200 cursor-pointer flex items-center gap-2"
                      >
                        <FaHeadset className="text-gray-600 text-lg" />
                        <Link
                          className="inter text-sm w-full"
                          href={
                            userRole === "admin"
                              ? `/dashboard/admin-help-center`
                              : "/dashboard/help-center"
                          }
                        >
                          Help & Support
                        </Link>
                      </li>
                      <li
                        onClick={handleOptionClick}
                        className="px-4 py-2 hover:bg-gray-100 rounded-md transition-colors duration-200 cursor-pointer flex items-center gap-2 text-red-500"
                      >
                        <IoIosLogOut className="text-lg" />
                        <Link className="inter text-sm w-full" href="/logout">
                          Log Out
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
