"use client"

import React from "react";
import Image, { StaticImageData } from "next/image";
import img1 from "@/public/dashboard/Ellipse 497.png";
import { FaEllipsisV } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";

// Sample image placeholders (Replace with dynamic images)


interface AppointmentCardProps {
    name: string;
    date: string;
    time: string;
    type: string;
    image: StaticImageData;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ name, date, time, type, image }) => {
    return (
        <div className="  bg-[#F9FAFB] inter p-[10px]  flex flex-col rounded-[12px] gap-2">
            {/* Profile Image */}


            {/* Details */}
            <div className="flex w-full  lg:flex-col xl:flex-row items-center gap-2">
                <div className=" rounded-full overflow-hidden">
                    <Image src={image} alt={name} className="" />
                </div>
                <div className=" flex flex-col  w-full">
                    <div className="space-y-1">
                        <h3 className="text-base leading-[160%] font-[600] text-[#070707]">{name}</h3>
                        <p className="text-sm leading-[160%] text-[#777980]">{date}, {time}</p>
                        <p className="text-sm leading-[160%] text-[#777980]">{type}</p>
                    </div>
                    <div>
                        <div className="flex gap-2 mt-2 w-full ">
                            <button className="border border-[#004D49] w-full text-sm leading-[160%] font-[500]   text-[#004D49] py-[10px] px-6 rounded-[4px] hover:bg-[#004D49] hover:text-white  transition">Reject</button>
                            <button className="border border-[#004D49] w-full text-sm leading-[160%] font-[500]   text-[#004D49] py-[10px] px-6 rounded-[4px] hover:bg-[#004D49] hover:text-white  transition">Accept</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}

        </div>
    );
};

const AppointmentRequests: React.FC = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isHidden, setIsHidden] = React.useState(false);

    const handleToggleVisibility = () => {
        setIsHidden(!isHidden);
        setIsOpen(false); // Close dropdown after clicking
    };

    const requests = [
        {
            name: "Joshua Jones",
            date: "20 Feb",
            time: "11:00 am - 11:45 am",
            type: "Individual Counselling",
            image: img1,
        },
        {
            name: "Iva Ryan",
            date: "20 Feb",
            time: "11:00 am - 11:45 am",
            type: "Individual Counselling",
            image: img1,
        },
        {
            name: "Rhonda Rhodes",
            date: "20 Feb",
            time: "11:00 am - 11:45 am",
            type: "Individual Counselling",
            image: img1,
        },
    ];

    return (
        <div className="rounded-[12px]">
            <div className="flex justify-between items-center">
                <h2 className="text-lg inter font-semibold text-[#004D49] leading-[160%] mb-4">Appointment Request</h2>
                <div
                    className="relative cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <FaEllipsisV className="rotate-90 text-[#D4D4D4]" />
                    {isOpen && (
                        <div className="cursor-pointer absolute right-0 top-full p-[14px] bg-white rounded-md shadow-lg">
                            <button
                                onClick={handleToggleVisibility}
                                className="cursor-pointer flex w-[151px] justify-center items-center gap-2 text-[#1E1E1E]"
                            >
                                <span>
                                    {isHidden ? <FaEye className="text-base" /> : <FaRegEyeSlash className="text-base" />}
                                </span>
                                <span className="text-xs inter leading-[160%]">
                                    {isHidden ? 'Show Appointment' : 'Hide Appointment'}
                                </span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className={`${isHidden ? 'hidden' : 'flex flex-col gap-4'} transition-opacity duration-300`}>
                {requests.map((request, index) => (
                    <AppointmentCard key={index} {...request} />
                ))}
            </div>
        </div>
    );
};

export default AppointmentRequests;
