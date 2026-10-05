"use client";

import React, { useState, useRef, useEffect } from "react";
import { MdNotifications, MdChat } from "react-icons/md";
import { FaCaretDown } from "react-icons/fa";
import {  IoIosLogOut } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { IoSettingsOutline } from "react-icons/io5";
import { PiHandWithdrawBold } from "react-icons/pi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import authApi from "@/src/redux/features/auth/authApi";
import Image from "next/image";
// import userRefundApi from "@/src/redux/features/user-refund-api/userRefundApi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  // const [amount, setAmount] = useState<number>(0);
  // const [submitError, setSubmitError] = useState<string | null>(null);
  // const [isOpenWallet, setIsOpenWallet] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // const [userRole, setUserRole] = useState(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const walletRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // const [withdraw] = userRefundApi.useRefundWithdrawMutation();

  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const {
    data: userData,
    // isLoading: isLoadings,
    // refetch,
  } = authApi.useMeQuery(undefined);

  const userType = userData?.data?.type;

  const [logout, { isLoading: isLoggingOut }] = authApi.useLogoutMutation();

  // Close dropdown on outside click
  // useEffect(() => {
  //   function handleClickOutside(event: MouseEvent) {
  //     if (
  //       dropdownRef.current &&
  //       !dropdownRef.current.contains(event.target as Node)
  //     ) {
  //       setIsOpen(false);
  //     }

  //     if (
  //       walletRef.current &&
  //       !walletRef.current.contains(event.target as Node)
  //     ) {
  //       setIsOpenWallet(false);
  //     }
  //   }

  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => document.removeEventListener("mousedown", handleClickOutside);
  // }, []);

  useEffect(() => {
    // const role = localStorage.getItem("userRole");
    // setUserRole(role);
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      localStorage.clear();
      sessionStorage.clear();
      router.push("/login");
    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  const profileDetailsRoute = () => {
    if (userData?.["data"]?.type === "coach") {
      router.push(`/dashboard/coach-profile-details/${userData?.data?.id}`);
    }
  };

  // const handleWithdraw = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   setSubmitError(null);

  //   if (!userData?.["data"]?.banking_id || !amount) {
  //     setSubmitError("Bank ID or amount is missing.");
  //     return;
  //   }

  //   try {
  //     const response = await withdraw({
  //       banking_id: userData?.["data"]?.banking_id,
  //       formData: JSON.stringify({ amount }),
  //     }).unwrap();

  //     if (!response?.success) {
  //       const messageObj = response?.message;
  //       if (typeof messageObj === "object" && messageObj?.message) {
  //         setSubmitError(messageObj.message);
  //       } else if (typeof messageObj === "string") {
  //         setSubmitError(messageObj);
  //       } else {
  //         setSubmitError("Withdrawal failed. Please try again.");
  //       }
  //     }
  //   } catch (err) {
  //     const msg = err?.data?.message;
  //     if (typeof msg === "object" && msg?.message) {
  //       setSubmitError(msg.message);
  //     } else if (typeof msg === "string") {
  //       setSubmitError(msg);
  //     } else {
  //       setSubmitError("Something went wrong.");
  //     }
  //   }
  // };

    const handleWithDrawroute = () => {
      if(userType === "user"){
        router.push("/dashboard/balance")
      }else if(userType === "coach"){
        router.push("/dashboard/earnings")
      }
    }

  return (
    <div className="flex justify-center items-end px-8 relative z-50">
      <div className="flex items-center gap-4">
        {isLoading ? (
          <div className="flex items-center gap-4">
            <div className="w-6 h-6 rounded-full bg-gray-300 animate-pulse"></div>
            <div className="w-6 h-6 rounded-full bg-gray-300 animate-pulse"></div>
            <div className="w-20 h-8 rounded-md bg-gray-300 animate-pulse"></div>
            <div className="w-12 h-12 rounded-full bg-gray-300 animate-pulse"></div>
          </div>
        ) : (
          <>
            {userType !== "admin" && (
              <>
                <MdNotifications className="text-xl cursor-pointer" />
                <Link href="/dashboard/message">
                  <MdChat className="text-xl cursor-pointer" />
                </Link>
                {/* Wallet */}
                <div className="relative" ref={walletRef}>
                  <div
                    className="flex items-center gap-2 bg-white px-4 py-1 rounded-md shadow text-[#004d49] font-bold cursor-pointer select-none"
                    onClick={handleWithDrawroute}
                  >
                    ${parseInt(userData?.data?.totalbalance).toFixed(2)}
                    {/* <IoIosArrowDown
                      className={`text-lg transition-transform duration-300 ${
                        isOpenWallet ? "rotate-180" : ""
                      }`}
                    /> */}
                  </div>

                  {/* <div className="relative">
                    <div
                      className={`absolute right-0 mt-2 w-60 bg-white rounded-lg shadow-lg p-4 transition-all duration-300 transform origin-top-right border border-gray-300 
                  ${
                    isOpenWallet
                      ? "opacity-100 scale-100 pointer-events-auto"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
                    >
                      <div className="h-4 w-4 bg-white border-l border-t border-gray-300 rotate-45 absolute -top-2 right-4"></div>
                      <form onSubmit={handleWithdraw} className="space-y-2">
                        <input
                          type="number"
                          value={amount}
                          onChange={(e) =>
                            setAmount(parseFloat(e.target.value))
                          }
                          placeholder="Enter amount"
                          accept="number"
                          className="w-full p-2 rounded-md border border-gray-300 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        {submitError && (
                          <p className="text-sm text-red-500 text-center">
                            {submitError}
                          </p>
                        )}
                        <button
                          type="submit"
                          className="w-full p-2 rounded-md bg-[#004d49] text-white cursor-pointer"
                        >
                          Withdraw
                        </button>
                      </form>
                    </div>
                  </div> */}
                </div>
              </>
            )}

            {/* Profile dropdown */}
            <div className="relative" ref={dropdownRef}>
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setIsOpen((prev) => !prev)}
              >
                <div className="w-10 h-10 rounded-md bg-gray-200 overflow-hidden">
                  <Image
                    src={`${imageUrl}/storage/avatar/${userData?.data?.avatar}`}
                    alt="profile"
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                    width={100}
                    height={100}
                  />
                </div>
                <FaCaretDown
                  className={`text-gray-600 text-sm transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </div>

              {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg p-2 transition-all duration-300 transform origin-top-right">
                  <div className="absolute -top-2 right-4 w-4 h-4 bg-white transform rotate-45"></div>
                  <ul className="text-black bg-white">
                    {userType == "coach" && (
                      <li
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2 hover:bg-gray-100 rounded-md transition-colors cursor-pointer flex items-center gap-2"
                      >
                        <CgProfile className="text-gray-600 text-lg" />
                        <button
                          onClick={profileDetailsRoute}
                          className="text-sm w-full text-start"
                        >
                          Profiles
                        </button>
                      </li>
                    )}
                    <li
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-2 hover:bg-gray-100 rounded-md transition-colors cursor-pointer flex items-center gap-2"
                    >
                      <IoSettingsOutline className="text-gray-600 text-lg" />
                      <Link
                        href="/dashboard/settings"
                        className="text-sm w-full"
                      >
                        Settings
                      </Link>
                    </li>
                    {userType !== "admin" && (
                    <li
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-2 hover:bg-gray-100 rounded-md transition-colors cursor-pointer flex items-center gap-2"
                    >
                      <PiHandWithdrawBold className="text-gray-600 text-lg" />
                      <Link
                        href="/dashboard/withdraw"
                        className="text-sm w-full"
                      >
                        Withdraw Money
                      </Link>
                    </li>
                    )}
                    <li
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-2 hover:bg-gray-100 rounded-md transition-colors cursor-pointer flex items-center gap-2 text-red-500"
                    >
                      <IoIosLogOut className="text-lg" />
                      <button
                        className="text-sm w-full text-left"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                      >
                        {isLoggingOut ? "Logging out..." : "Log Out"}
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
