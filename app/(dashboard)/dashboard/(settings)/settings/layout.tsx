"use client";
import React from "react";
import { FaFileAlt } from "react-icons/fa";
import { FaBellSlash, FaCreditCard, FaRegUser } from "react-icons/fa6";
import { useRouter, usePathname } from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    if (pathname === "/dashboard/settings") {
      router.push("/dashboard/settings/account");
    }
  }, [pathname, router]);

  const menuItems = [
    {
      icon: <FaRegUser />,
      label: "Account",
      path: "/dashboard/settings/account",
    },
    {
      icon: <FaFileAlt />,
      label: "Certificates",
      path: "/dashboard/settings/certificates",
    },
    {
      icon: <FaBellSlash />,
      label: "Notifications",
      path: "/dashboard/settings/notifications",
    },
    {
      icon: <FaCreditCard />,
      label: "Billings",
      path: "/dashboard/settings/billings",
    },
  ];

  return (
    <div className="  inter">
      <div className="lg:mb-8 md:mb-6 mb-4 flex justify-between">
        <div>
          <h2 className="md:text-lg font-bold text-[#004D49]">Settings</h2>
          <p className="text-sm text-gray-500">
            Customize until it matches your workflows
          </p>
        </div>
        <div className="flex md:gap-[14px] gap-2">
          <button className="md:px-[24px] md:text-base text-sm px-2 cursor-pointer md:py-3 py-1  md:w-[148px] md:h-[50px] h-[32px] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[10px] font-medium">
            Cancel
          </button>
          <button className="md:px-[24px] md:text-base text-sm px-4 cursor-pointer md:py-3 py-1 md:w-[148px] md:h-[50px] h-[32px] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[10px] font-medium">
            Save
          </button>
        </div>
      </div>
      <div className="flex lg:flex-row  flex-col bg-white lg:p-6 md:p-4 p-2 md:gap-6 gap-4">
        <div className="lg:w-[178px]  ">
          <div className=" lg:pr-6 lg:border-r h-full border-[#DCE4E8] ">
            <div className="lg:flex lg:flex-col grid md:grid-cols-4 grid-cols-2">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  onClick={() => router.push(item.path)}
                  className={`flex items-center lg:gap-3  gap-1 w-full lg:px-4 px-2  lg:py-3 py-2 md:text-base text-sm rounded-lg cursor-pointer
                  ${
                    pathname === item.path
                      ? "bg-green-100 text-[#004D49] font-bold"
                      : "text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full ">{children}</div>
      </div>
    </div>
  );
}
