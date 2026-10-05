"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MdOutlineHomeRepairService, MdSubscriptions } from "react-icons/md";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { BsFillCreditCard2FrontFill } from "react-icons/bs";
import { MdOutlineSubscriptions } from "react-icons/md";

import {
  Calendar,
  List,
  LayoutDashboard,
  ClipboardCheck,
  User,
  MessageSquare,
  Menu,
  X,
  SquarePen,
  Landmark,
  DollarSign,
  BadgeDollarSign,
  File,
} from "lucide-react";

import Image from "next/image";
import { RxAvatar } from "react-icons/rx";
import authApi from "@/src/redux/features/auth/authApi";
import { MdContactSupport } from "react-icons/md";


export function Sidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Use the me query to get user role
  const { data: userData } = authApi.useMeQuery(undefined, {
    skip: typeof window === "undefined" || !localStorage.getItem("token"),
  });
  const userName = userData?.data?.name || "User";

  const userRole = userData?.data?.type || "user";



  useEffect(() => {
    // Remove the setTimeout and use the query loading state
    if (userData) {
      setIsLoading(false);
    }
  }, [userData]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !sidebarRef.current?.contains(event.target as Node) &&
        !buttonRef.current?.contains(event.target as Node) &&
        isMobileMenuOpen
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  const menuItems = [
    {
      id: "dashboard",
      href: "/dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: "Dashboard",
      roles: ["admin", "coach", "user"],
    },
    {
      id: "subscription",
      href: "/dashboard/subscription",
      icon: <DollarSign className="w-5 h-5" />,
      label: "Subscription",
      roles: ["user"],
    },
    {
      id: "consumer-list",
      href: "/dashboard/consumer-list",
      icon: <RxAvatar className="w-5 h-5" />,
      label: "Consumer List",
      roles: ["coach"],
    },
    {
      id: "subscription-request",
      href: "/dashboard/subscription-request",
      icon: <MdOutlineSubscriptions className="w-5 h-5" />,
      label: "Subscription request",
      roles: ["coach"],
    },
    {
      id: "schedule",
      href: "/dashboard/schedule",
      icon: <ClipboardCheck className="w-5 h-5" />,
      iconTwo: <MdOutlineKeyboardArrowDown className="w-6 h-6" />,
      label: "Schedule",
      subMenu: ["One Time", "Subscription"],
      roles: ["coach", "user"],
    },
    {
      id: "coach-management",
      href: "/dashboard/coach-management",
      icon: <User className="w-5 h-5" />,
      iconTwo: <MdOutlineKeyboardArrowDown className="w-6 h-6" />,
      subMenu: ["Pending Application", "All Coach", "Suspend Coach"],
      label: "Coach Management",
      roles: ["admin"],
    },
    {
      id: "client-management",
      href: "/dashboard/client-management",
      icon: <User className="w-5 h-5" />,
      iconTwo: <MdOutlineKeyboardArrowDown className="w-6 h-6" />,
      subMenu: ["All Client", "Suspend Client"],
      label: "Client Management",
      roles: ["admin"],
    },
    {
      id: "session-management",
      href: "/dashboard/session-management",
      icon: <ClipboardCheck className="w-5 h-5" />,
      label: "Session Management",
      roles: ["admin"],
    },
    {
      id: "financial-management",
      href: "/dashboard/financial-management",
      icon: <BsFillCreditCard2FrontFill className="w-5 h-5" />,
      iconTwo: <MdOutlineKeyboardArrowDown className="w-6 h-6" />,
      // subMenu: ["Platform Income", "Coach Payouts", "Refund & Cancel Request"], //when coach payouts and refund will need just uncomment
      subMenu: ["Platform Income",],
      label: "Financial Manage",
      roles: ["admin"],
    },
    {
      id: "coach-list",
      href: "/dashboard/coach-list",
      icon: <List className="w-5 h-5" />,
      label: "Coach List",
      roles: ["user"],
    },
    {
      id: "calendar",
      href: "/dashboard/calender",
      icon: <Calendar className="w-5 h-5" />,
      label: "Calendar",
      roles: ["coach", "user"],
    },
    {
      id: "support-message",
      href: "/dashboard/support-message",
      icon: <MessageSquare className="w-5 h-5" />,
      label: "Support Message",
      roles: ["admin"],
    },
    {
      id: "subscription-plan",
      href: "/dashboard/subscription-plan",
      icon: <MdSubscriptions className="w-5 h-5" />,
      label: "Subscription Plan",
      roles: ["coach"],
    },
    {
      id: "create-service",
      href: "/dashboard/create-coach-service",
      icon: <SquarePen className="w-5 h-5" />,
      label: "Create New Service",
      roles: ["coach"],
    },
    {
      id: "create-blog",
      href: "/dashboard/create-blog",
      icon: <SquarePen className="w-5 h-5" />,
      label: "Create New Blog",
      roles: ["coach"],
    },
    {
      id: "my-service-blog",
      href: "/dashboard/my-service-blog",
      icon: <MdOutlineHomeRepairService className="w-5 h-5" />,
      label: "My Service and Blog",
      roles: ["coach"],
    },
    {
      id: "earnings",
      href: "/dashboard/earnings",
      icon: <Landmark className="w-5 h-5" />,
      label: "Earnings",
      roles: ["coach"],
    },
    {
      id: "balance",
      href: "/dashboard/balance",
      icon: <BadgeDollarSign className="w-5 h-5" />,
      label: "Balance",
      roles: ["user"],
    },
    {
      id: "resource",
      href: "/dashboard/resource",
      icon: <File className="w-5 h-5" />,
      label: "Resource",
      roles: ["user","coach","admin"],
    },
    {
      id: "support",
      href: "/support",
      icon: <MdContactSupport className="w-5 h-5" />,
      label: "Support",
      roles: ["coach", "user"],
    },

    // {
    //   href: "/dashboard/message",
    //   icon: <MessageSquare className="w-5 h-5" />,
    //   label: "Message",
    //   roles: ["admin", "coach", "user"],
    // },
  ];

  const [subMenuOpen, setSubMenuOpen] = useState("");
  const route = useRouter();

  const handleSubMenu = (id: string) => {
    setSubMenuOpen((prev) => (prev === id ? "" : id));
  };

  const handleSubMenuButton = (sub: string) => {
    route.push(`${sub}`);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        ref={buttonRef}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Sidebar Container */}
      <div
        ref={sidebarRef}
        className={`fixed 
        lg:translate-x-0
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        transition-transform duration-300
        bg-white shadow-md p-4 
        flex flex-col
        w-64 min-h-screen lg:min-h-full
        z-40
      `}
      >
        {/* Logo Section */}
        <div className="flex justify-center items-center mb-4">
          <Link href="/">
            <Image
              alt="logo"
              src="/logo2.png"
              width={150}
              height={50}
              priority
              className="w-auto h-auto"
            />
          </Link>
        </div>
        <div>
          <p className="text-center bg-green-100 text-lg py-1 uppercase font-semibold rounded-xl ">
            {userRole} <br /> <span className="text-xs ">{userName}</span>
          </p>
          <p></p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-2">
          {isLoading
            ? // Loading skeleton
              Array(6)
                .fill(0)
                .map((_, index) => (
                  <div key={index} className="flex items-center px-6 gap-2 p-2">
                    <div className="w-5 h-5 rounded bg-gray-300 animate-pulse"></div>
                    <div className="w-24 h-4 rounded bg-gray-300 animate-pulse"></div>
                  </div>
                ))
            : menuItems
                .filter((item) => item.roles.includes(userRole))
                .map(({ href, icon, label, iconTwo, subMenu, id }) => {
                  const isActive = pathname === href;

                  const manage =
                    href.includes("client-management") ||
                    href.includes("coach-management") ||
                    href.includes("schedule") ||
                    href.includes("financial-management");
                  return (
                    <div key={id}>
                      {manage ? (
                        <div>
                          <button
                            className={`flex w-full items-center cursor-pointer px-3 pr-1 gap-2 p-2 rounded-lg transition focus:bg-[#004D492E] focus:text-[#004D49] focus:font-semibold ${
                              (id === subMenuOpen)
                                ? "bg-[#004D492E] text-[#004D49] font-semibold"
                                : "hover:bg-[rgba(0,77,73,0.18)]"
                            }`}
                            onClick={() => handleSubMenu(id)}
                          >
                            <div className="flex items-center gap-2  w-full">
                              <span>{icon}</span>
                              <div className="whitespace-nowrap flex items-center justify-between gap-[6px] w-full">
                                {label}
                                <span
                                  className={`${
                                    id === subMenuOpen
                                      ? "rotate-180 duration-300"
                                      : "rotate-0 duration-300"
                                  }`}
                                >
                                  {iconTwo}
                                </span>
                              </div>
                            </div>
                          </button>
                          {id === subMenuOpen && (
                            <div className="flex flex-col gap-[2px] pt-3">
                              {subMenu.map((sub, index) => {
                                //to correct the path cause if i pass the href/sub then its getting space & thats is problem
                                const toUrlPath = (path: string) =>
                                  path
                                    .toLowerCase()
                                    .replace(/&/g, "")
                                    .replace(/\W+/g, "-")
                                    .replace(/^-+|-+$/g, "");
                                const subMenuActive = pathname === (`${href}/${toUrlPath(sub)}`)
                                return (
                                  <button
                                    className={`cursor-pointer text-start p-2 pl-10 rounded-md text-sm font-medium text-[#1E1E1E] ${
                                      subMenuActive
                                        ? "bg-[#004D49] text-white font-semibold"
                                        : "hover:bg-[rgba(0,77,73,0.18)]"
                                    }`}
                                    key={index}
                                    onClick={() =>
                                      //need to pass the
                                      handleSubMenuButton(
                                        `${href}/${toUrlPath(sub)}`
                                      )
                                    }
                                  >
                                    {sub}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ) : (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center px-3 gap-2 p-2 rounded-lg transition ${
                            isActive
                              ? "bg-[#004D49] text-white font-semibold"
                              : "hover:bg-[rgba(0,77,73,0.18)]"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{icon}</span>
                            <span>{label}</span>
                          </div>
                        </Link>
                      )}
                    </div>
                  );
                })}
        </nav>
      </div>
    </>
  );
}
