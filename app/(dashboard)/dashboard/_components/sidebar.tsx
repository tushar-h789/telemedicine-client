"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  List,
  LayoutDashboard,
  ClipboardCheck,
  User,
  BarChart,
  MessageSquare,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";
import { RxAvatar } from "react-icons/rx";

export function Sidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<"user" | "coach" | "admin">("coach");
  const [isLoading, setIsLoading] = useState(true);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setUserRole(storedRole as "user" | "coach" | "admin");
    }
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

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
      href: "/dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: "Dashboard",
      roles: ["admin", "coach", "user"],
    },
    {
      href: "/dashboard/consumer-list",
      icon: <RxAvatar className="w-5 h-5" />,
      label: "Consumer List",
      roles: ["coach"],
    },
    {
      href: "/dashboard/user-list",
      icon: <User className="w-5 h-5" />,
      label: "User List",
      roles: ["admin"],
    },
    {
      href: "/dashboard/service-requests",
      icon: <ClipboardCheck className="w-5 h-5" />,
      label: "Service Requests",
      roles: ["admin"],
    },
    {
      href: "/dashboard/reports",
      icon: <BarChart className="w-5 h-5" />,
      label: "Reports",
      roles: ["admin"],
    },
    {
      href: "/dashboard/coach-list",
      icon: <List className="w-5 h-5" />,
      label: "Coach List",
      roles: ["user"],
    },
    {
      href: "/dashboard/calender",
      icon: <Calendar className="w-5 h-5" />,
      label: "Calendar",
      roles: ["coach", "user"],
    },
    {
      href: "/dashboard/schedule",
      icon: <ClipboardCheck className="w-5 h-5" />,
      label: "Schedule",
      roles: ["coach", "user"],
    },

    {
      href: "/dashboard/support-message",
      icon: <MessageSquare className="w-5 h-5" />,
      label: "Support Message",
      roles: ["admin"],
    },
    {
      href: "/dashboard/message",
      icon: <MessageSquare className="w-5 h-5" />,
      label: "Message",
      roles: ["admin", "coach", "user"],
    },
    {
      href: "/dashboard/created-user",
      icon: <MessageSquare className="w-5 h-5" />,
      label: "Created User",
      roles: ["admin"],
    },
    {
      href: "/dashboard/coach-info",
      icon: <MessageSquare className="w-5 h-5" />,
      label: "Coach Info",
      roles: ["admin"],
    },
    {
      href: "/dashboard/support",
      icon: <MessageSquare className="w-5 h-5" />,
      label: "Support",
      roles: ["admin"],
    },
    {
      href: "/dashboard/create-coach",
      icon: <MessageSquare className="w-5 h-5" />,
      label: "Create Coach",
      roles: ["admin"],
    },
    {
      href: "/dashboard/coach-hair",
      icon: <MessageSquare className="w-5 h-5" />,
      label: "Coach Hair",
      roles: ["admin"],
    },
  ];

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
        className={`fixed lg:static 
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
          <Link href="/dashboard">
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
                .map(({ href, icon, label }) => {
                  const isActive = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center px-6 gap-2 p-2 rounded-lg transition ${
                        isActive
                          ? "bg-[#004D49] text-white font-semibold"
                          : "hover:bg-[rgba(0,77,73,0.18)]"
                      }`}
                    >
                      {icon} <span className="whitespace-nowrap">{label}</span>
                    </Link>
                  );
                })}
        </nav>
      </div>
    </>
  );
}
