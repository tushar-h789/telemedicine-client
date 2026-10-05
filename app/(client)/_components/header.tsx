"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import logo from "@/public/Logo.png";
import Image from "next/image";
import { CiMenuFries } from "react-icons/ci";
import { IoClose } from "react-icons/io5";
import authApi from "@/src/redux/features/auth/authApi";

import { IoIosArrowDown } from "react-icons/io";
// import { useMeQuery, useLogoutMutation } from "@/src/redux/features/auth/authApi";
import { useRef } from "react";

// Add this import at the top
import { usePathname, useRouter } from "next/navigation";
import NotificationReviews from "./notification-review";
import { BookA, LogOut, PlusIcon } from "lucide-react";
import { ImProfile } from "react-icons/im";
import { MdDashboard, MdSubscriptions } from "react-icons/md";
import { FaServicestack } from "react-icons/fa";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const [userType, setUserType] = useState<string | null>(null);
  const pathname = usePathname(); // Add this line
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;
  const router = useRouter();

  const { data: userData } = authApi.useMeQuery(undefined);

  const [logout] = authApi.useLogoutMutation();

  useEffect(() => {
    if (userData?.["data"]?.type) {
      setUserType(userData["data"].type);
    }
  }, [userData]);

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Add this state at the top of the component
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Update the renderAuthButtons function
  // Add dropdownRef before the component's return
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Add this useEffect after other useEffect
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Make sure your renderAuthButtons function has the ref attached
  const renderAuthButtons = () => {
    if (userType) {
      return (
        <div className="flex items-center gap-4">
          <NotificationReviews />

          <div className="relative" ref={dropdownRef}>
            <div className="flex items-center justify-center gap-[6px]">
              <div className="w-10 h-10 rounded-full bg-gray-200 cursor-pointer overflow-hidden">
                <Image
                  src={`${imageUrl}/storage/avatar/${userData?.["data"]?.avatar}`}
                  alt="profile"
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                  width={100}
                  height={100}
                />
              </div>
              <span
                className="cursor-pointer"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <IoIosArrowDown
                  className={`text-2xl text-[#004D49] duration-300 ${
                    isDropdownOpen ? "rotate-180" : ""
                  } `}
                />
              </span>
            </div>

            {isDropdownOpen && (
              <div className="absolute overflow-hidden -translate-x-1/2 mt-8 w-[314px]  bg-white rounded-lg shadow-lg  z-50 border border-gray-200">
                <div className="">
                  {/* Profile Section */}
                  <div className="  pt-6 px-6 ">
                    <div className="flex relative flex-col  items-center ">
                      <div className="w-12 h-12 mb-4 rounded-full bg-gray-200 cursor-pointer overflow-hidden">
                        <Image
                          src={`${imageUrl}/storage/avatar/${userData?.["data"]?.avatar}`}
                          alt="profile"
                          className="w-full h-full object-cover"
                          crossOrigin="anonymous"
                          width={100}
                          height={100}
                        />
                      </div>
                      <span className="absolute right-0 cursor-pointer">
                        <Link href="/dashboard/settings/account">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                          >
                            <path
                              d="M12.0513 2.71536L12.7846 1.98203C13.6513 1.11536 15.1596 1.11536 16.0263 1.98203L16.618 2.5737C16.8314 2.78535 17.0009 3.03718 17.1165 3.31466C17.2321 3.59214 17.2916 3.88976 17.2916 4.19037C17.2916 4.49097 17.2321 4.78859 17.1165 5.06607C17.0009 5.34355 16.8314 5.59538 16.618 5.80703L15.8846 6.54037L12.0513 2.70703V2.71536ZM11.168 3.5987L3.5763 11.1904C3.33464 11.432 3.18464 11.7487 3.15964 12.0904L2.93464 14.532C2.90964 14.8404 3.01797 15.1404 3.23464 15.3654C3.43464 15.5654 3.69297 15.6737 3.96797 15.6737H4.05964L6.5013 15.4487C6.84297 15.4154 7.15964 15.2654 7.4013 15.0237L14.993 7.43203L11.1596 3.5987H11.168ZM18.9596 18.332C18.9596 17.9904 18.6763 17.707 18.3346 17.707H1.66797C1.3263 17.707 1.04297 17.9904 1.04297 18.332C1.04297 18.6737 1.3263 18.957 1.66797 18.957H18.3346C18.6763 18.957 18.9596 18.6737 18.9596 18.332Z"
                              fill="#004D49"
                            />
                          </svg>
                        </Link>
                      </span>
                      <h3 className="text-2xl lg:mb-8 md:mb-6 mb-4 font-medium text-[#06000F] capitalize">
                        {userData?.["data"]?.name}
                      </h3>
                      <div className="w-full h-[1px] bg-[#0000001A]"></div>
                    </div>
                  </div>

                  {/* Menu Items  =========================dropdown=======================*/}

                  <div className="mt-5 flex flex-col ">
                    <button
                      className="flex gap-2 text-lg py-4 px-6  text-[#06000F] leading-[100%]  hover:bg-gray-100 items-center cursor-pointer"
                      onClick={() => {
                        setIsDropdownOpen(false);
                        if (userType === "coach") {
                          router.push(
                            `/profile-details/${userData?.["data"]?.id}`
                          );
                        } else {
                          router.push(`dashboard/settings/account`);
                        }
                      }}
                    >
                      <span>
                        {" "}
                        <ImProfile className="text-[#004D49] w-[16px] h-4" />{" "}
                      </span>{" "}
                      My Profile
                    </button>
                    <Link
                      href="/dashboard"
                      className="flex gap-2 py-4 px-6 text-lg  text-[#06000F] leading-[100%] hover:bg-gray-100 items-center"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <span>
                        {" "}
                        <MdDashboard className="text-[#004D49] w-[16px] h-4" />{" "}
                      </span>{" "}
                      Dashboard
                    </Link>

                    {userType === "coach" && (
                      <>
                        <button
                          className="flex gap-2 py-4 px-6 text-lg  text-[#06000F] leading-[100%] hover:bg-gray-100 items-center cursor-pointer"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            router.push(
                              `/services/my-service/${userData?.["data"]?.id}`
                            );
                          }}
                        >
                          <span>
                            {" "}
                            <FaServicestack className="text-[#004D49] w-[16px] h-4" />{" "}
                          </span>{" "}
                          My Services
                        </button>
                        <button
                          className="flex gap-2 py-4 px-6 text-lg  text-[#06000F] leading-[100%] hover:bg-gray-100 items-center cursor-pointer"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            router.push(
                              `/blogs/my-blog/${userData?.["data"]?.id}`
                            );
                          }}
                        >
                          <span>
                            {" "}
                            <BookA className="text-[#004D49] w-[16px] h-4  " />{" "}
                          </span>{" "}
                          My Blogs
                        </button>
                      </>
                    )}
                    <Link
                      href="/subscription"
                      className="flex py-4 px-6 gap-2 text-lg  text-[#06000F] leading-[100%] hover:bg-gray-100 items-center"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <span>
                        <MdSubscriptions className="text-[#004D49] w-[16px] h-4" />
                      </span>{" "}
                      Subscription
                    </Link>

                    {userType === "admin" ? (
                      ""
                    ) : (
                      <Link
                        href="/add-bank-account"
                        className="flex py-4 px-6 gap-2 text-lg  text-[#06000F] leading-[100%] hover:bg-gray-100 items-center"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <span>
                          <MdSubscriptions className="text-[#004D49] w-[16px] h-4" />
                        </span>{" "}
                        Add Bank Account
                      </Link>
                    )}

                    {/* Create Actions with Icons */}
                    {userType === "coach" && (
                      <>
                        <Link
                          href="/dashboard/create-coach-service"
                          className="flex py-4 px-6 gap-2 text-lg  text-[#06000F] leading-[100%] hover:bg-gray-100 items-center"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <PlusIcon className=" w-4 h-4 bg-[#004D49] rounded-full  text-white" />
                          Create New Service
                        </Link>

                        <Link
                          href="/blogs/create-blog"
                          className="flex gap-2 px-6 text-lg py-4  text-[#06000F] leading-[100%] hover:bg-gray-100 items-center"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <PlusIcon className=" w-4 h-4 bg-[#004D49] rounded-full  text-white" />
                          Create New Blog
                        </Link>
                      </>
                    )}
                    {/* Logout */}
                    <div className="group">
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsDropdownOpen(false);
                        }}
                        className="flex w-full gap-2 cursor-pointer text-lg py-4 px-6 border-t border-[#06000F1A]   text-[#06000F] leading-[100%] hover:bg-red-400 hover:text-white items-center"
                      >
                        <span>
                          <LogOut className="text-[#004D49] group-hover:text-white  w-[16px] h-4" />
                        </span>
                        Log Out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <>
        <button>
          <Link
            href="/login"
            className="px-[28px] py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
          >
            Log in
          </Link>
        </button>
        <button>
          <Link
            href="/sign-up"
            className="px-[28px] py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
          >
            Sign up
          </Link>
        </button>
      </>
    );
  };

  return (
    <>
      <div className="sticky top-0 left-0 z-100 bg-white w-full border-b border-[#E6E6E6]">
        <div className="max-w-[1200px] mx-auto px-5 2xl:px-0 flex items-center justify-between md:text-lg text-base relative leading-[180%] inter">
          <div className="py-[10.3px]">
            <Link href="/">
              <Image src={logo} alt="logo" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-[30px]">
            <ul className="flex items-center gap-6 leading-[180%]">
              {userType && (
                <Link href="/">
                  <li
                    className={`cursor-pointer ${
                      pathname === "/" ? "text-[#004D49] font-medium" : ""
                    }`}
                  >
                    Home
                  </li>
                </Link>
              )}
              <Link href="/about-us">
                <li
                  className={`cursor-pointer ${
                    pathname === "/about-us" ? "text-[#004D49] font-medium" : ""
                  }`}
                >
                  About us
                </li>
              </Link>
              {userType === "user" && (
                <Link href="/coach-list">
                  <li
                    className={`cursor-pointer ${
                      pathname === "/coach-list"
                        ? "text-[#004D49] font-medium"
                        : ""
                    }`}
                  >
                    Find a coach
                  </li>
                </Link>
              )}
              {/* <Link href="/service">
                <li className={`cursor-pointer ${pathname === '/service' ? 'text-[#004D49] font-medium' : ''}`}>
                  Service
                </li>
              </Link> */}

              {userType && (
                <>
                  {userType === "coach" && (
                    <>
                      <Link href="/dashboard/create-coach-service">
                        <li
                          className={`cursor-pointer ${
                            pathname === "/dashboard/create-coach-service"
                              ? "text-[#004D49] font-medium"
                              : ""
                          }`}
                        >
                          Create a service
                        </li>
                      </Link>
                    </>
                  )}
                  <Link href="/support">
                    <li
                      className={`cursor-pointer ${
                        pathname === "/support"
                          ? "text-[#004D49] font-medium"
                          : ""
                      }`}
                    >
                      Support
                    </li>
                  </Link>
                </>
              )}
            </ul>
          </div>

          <div className="hidden md:flex items-center gap-2 leading-[180%]">
            {renderAuthButtons()}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-full"
            onClick={() => setOpenMenu(!openMenu)}
          >
            {openMenu ? <IoClose size={24} /> : <CiMenuFries size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed top-0 z-100 left-0 h-screen bg-white w-[250px] transform transition-transform duration-300 md:hidden ${
          openMenu ? "translate-x-0" : "-translate-x-full"
        } shadow-lg`}
      >
        <div className="py-[10.3px]">
          <Link href="/">
            <Image src={logo} alt="logo" />
          </Link>
        </div>
        <div className="p-5">
          <ul className="flex flex-col gap-2 leading-[180%]">
            <Link href="/">
              <li
                className={`cursor-pointer hover:text-[#004D49] ${
                  pathname === "/" ? "text-[#004D49] font-medium" : ""
                }`}
              >
                Home
              </li>
            </Link>
            <Link href="/about-us">
              <li
                className={`cursor-pointer hover:text-[#004D49] ${
                  pathname === "/about-us" ? "text-[#004D49] font-medium" : ""
                }`}
              >
                About us
              </li>
            </Link>

            {userType === "user" && (
              <Link href="/coach-list">
                <li className="cursor-pointer hover:text-[#004D49]">
                  Find a coach
                </li>
              </Link>
            )}
            {userType && (
              <>
                <button
                  className={`text-start ${
                    pathname.includes("profile-details") &&
                    "text-[#004D49] font-medium"
                  } `}
                  onClick={() => {
                    router.push(`/profile-details/${userData?.["data"]?.id}`);
                  }}
                >
                  <li className="cursor-pointer hover:text-[#004D49]">
                    My Profile
                  </li>
                </button>
                <Link href="/dashboard">
                  <li className="cursor-pointer hover:text-[#004D49]">
                    Dashboard
                  </li>
                </Link>

                {userType === "coach" && (
                  <>
                    {/* <Link href="/coach-hair">
                      <li className="cursor-pointer hover:text-[#004D49]">
                        Coach Hair
                      </li>
                    </Link> */}
                    <button
                      className={`text-start ${
                        pathname.includes("my-service") &&
                        "text-[#004D49] font-medium"
                      }`}
                      onClick={() => {
                        router.push(
                          `/services/my-service/${userData?.["data"]?.id}`
                        );
                      }}
                    >
                      My Services
                    </button>
                    <button
                      className={`text-start ${
                        pathname.includes("my-blog") &&
                        "text-[#004D49] font-medium"
                      }`}
                      onClick={() => {
                        router.push(`/blogs/my-blog/${userData?.["data"]?.id}`);
                      }}
                    >
                      My Blogs
                    </button>
                    <Link href="/dashboard/create-coach-service">
                      <li className="cursor-pointer hover:text-[#004D49]">
                        Create Service
                      </li>
                    </Link>
                    <Link href="/dashboard/create-blog">
                      <li className="cursor-pointer hover:text-[#004D49]">
                        Create Blog
                      </li>
                    </Link>
                    <Link href="/coach-info-page">
                      <li className="cursor-pointer hover:text-[#004D49]">
                        Coach Info Page
                      </li>
                    </Link>
                  </>
                )}

                {userType === "user" && (
                  <Link href="/dashboard/subscription">
                    <li className="cursor-pointer hover:text-[#004D49]">
                      Subscription
                    </li>
                  </Link>
                )}

                <Link href="/support">
                  <li className="cursor-pointer hover:text-[#004D49]">
                    Support
                  </li>
                </Link>
              </>
            )}
          </ul>

          <div className="mt-10 flex flex-col gap-3">
            {userType ? (
              <button
                onClick={handleLogout}
                className="px-[16px] py-2 border border-[#004D49] text-[#004D49] rounded-[100px] font-medium text-center"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-[16px] py-2 border border-[#004D49] text-[#004D49] rounded-[100px] font-medium text-center"
                >
                  Log in
                </Link>
                <Link
                  href="/sign-up"
                  className="px-[16px] py-2 bg-[#004D49] rounded-[100px] font-medium text-white text-center"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
