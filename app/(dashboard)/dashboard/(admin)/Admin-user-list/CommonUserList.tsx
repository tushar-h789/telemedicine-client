import React from 'react';

import { FaEllipsisV } from "react-icons/fa";
import Image from "next/image";
import { LucideSettings2 } from "lucide-react";

import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import UserListFilters from '../user-list/components/filters';
import PaginationComponent from '@/app/components/shared/Pagination';


const CommonUserList = ({ title, report }: { title: string, report?: boolean }) => {
    const [showMonths, setShowMonths] = React.useState(false);
    const [selectedMonth, setSelectedMonth] = React.useState(title === "Appointment List" ? "All Appointments" : "All consumers");
    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 10;
    const [activePopup, setActivePopup] = React.useState<string | null>(null);
    const [schedules, setSchedules] = React.useState(schedulesAdmin);
    
    const appointment = title === "Appointment List"
    const consumer = title === "Consumer List"
    const coachList = title === "Coach List"

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    // Get filtered schedules with pagination
    const getFilteredSchedules = () => {
        let filteredData = [...schedules]; // Use schedules state instead of schedulesAdmin
        
        // Only apply month filtering for appointment view if not "All Appointments"
        if (appointment && selectedMonth !== "All Appointments") {
            filteredData = filteredData.filter(schedule => {
                const scheduleDate = new Date(schedule.date);
                const scheduleMonth = scheduleDate.toLocaleString('default', { month: 'long' });
                return scheduleMonth === selectedMonth;
            });
        }

        // Calculate pagination
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, filteredData.length);
        return filteredData.slice(startIndex, endIndex);
    };

    // Calculate total pages
    const getTotalPages = () => {
        const filteredData = appointment && selectedMonth !== "All Appointments"
            ? schedules.filter(schedule => {
                const scheduleDate = new Date(schedule.date);
                const scheduleMonth = scheduleDate.toLocaleString('default', { month: 'long' });
                return scheduleMonth === selectedMonth;
            })
            : schedules;

        return Math.ceil(filteredData.length / itemsPerPage);
    };

    // Handle page change
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Add function to handle status update
    const handleStatusUpdate = (scheduleId: string, newStatus: string) => {
        setSchedules(prevSchedules => 
            prevSchedules.map(schedule => 
                schedule.id === scheduleId 
                    ? { ...schedule, status: newStatus }
                    : schedule
            )
        );
        setActivePopup(null);
    };

    return (
        <div>
            <div className=" bg-[#ffffff] rounded-[12px]">
                <div className="rounded-[12px] p-[18px] inter  ">
                    <div className="flex justify-between">
                        <h2 className="cursor-pointer text-2xl flex items-center gap-2 dmSerif font-normal leading-[150%] text-[#004D49]">
                            {title}
                            <span>
                                {/* <IoIosArrowDown /> */}
                            </span>
                        </h2>
                        {appointment ? (
                            <UserListFilters
                                showMonths={showMonths}
                                setShowMonths={setShowMonths}
                                selectedMonth={selectedMonth}
                                setSelectedMonth={setSelectedMonth}
                                listType={title}
                                months={months}
                            />
                        ) : (
                            <button className="flex items-center cursor-pointer gap-2 px-4 py-2 border border-[#434343] rounded-md bg-white shadow-sm hover:bg-gray-100">
                                <LucideSettings2 className="w-5 h-5" />
                                Filter
                            </button>
                        )}
                    </div>

                    {/* Table Container */}
                    <div className="mt-4  overflow-x-auto">
                        <table className="min-w-[1200px] xl:min-w-full border-collapse">
                            <thead>
                                {/* Appointment List */}
                                {appointment && <tr className="text-left ">
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Order Id</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Consumer</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Instructor</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Department</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Hired Date</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Time</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Status</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">More</th>
                                </tr>
                                }

                                {/* Coach List */}
                                {coachList && <tr className="text-left ">
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Order Id</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Coach Profile</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Designation</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Joining Date</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Service No.</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Earn</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Location</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">More</th>

                                    {/* <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Time Left</th> */}
                                </tr>
                                }
                                {/* Consumer List */}
                                {(consumer && !report) && <tr className="text-left ">
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Order Id</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Consumer Profile</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Start Date</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Assigned Coach</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Service No.</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Cost</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Location</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">More</th>

                                </tr>
                                }
                                {/* Report List */}
                                {report && <tr className="text-left ">
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Id Code</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Profile</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Profile Type</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Location</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Report Date</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Action</th>
                                    <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">More</th>
                                </tr>}
                            </thead>
                            <tbody>
                                {getFilteredSchedules().map((schedule) => (
                                    <tr key={schedule.id} className=" text-gray-800 inter font-normal text-[14px]">

                                        {/* Appointment List */}
                                        {appointment && (
                                            <>
                                                <td className="p-3 inter font-bold">{schedule.id}</td>
                                                <td className="p-3">{schedule.orderId}</td>
                                                <td className="p-3 flex items-center gap-3">
                                                    <Image
                                                        src={schedule.profile}
                                                        alt={schedule.name}
                                                        width={100}
                                                        height={100}
                                                        className="rounded-full w-[30px] h-[30px] object-cover"
                                                    />
                                                    {schedule.name}
                                                </td>
                                                <td className="p-3">{schedule.assignedCoach}</td>
                                                <td className="p-3">{schedule.type}</td>
                                                <td className="p-3">{schedule.date}</td>
                                                <td className="p-3">{schedule.time}</td>
                                                <td className="p-3">
                                                    <button className={`w-[96px] h-[40px] flex items-center justify-center inter rounded-[4px] text-[#004D49] hover:bg-[#004D49] hover:text-white transition ${schedule.status === "Pending" ? "bg-[#F9C80E1A] text-[#F9C80E]" : schedule.status === "Complete" ? "bg-[#22CAAD1A] text-[#22CAAD]" : schedule.status === "Active" ? "bg-[#004D491A] text-[#004D49]" : "bg-[#EB3D4D1A] text-[#EB3D4D]"}`}>
                                                        {schedule.status}
                                                    </button>
                                                </td>
                                                <td className="p-3 text-gray-500 cursor-pointer relative">
                                                    <div onClick={() => setActivePopup(activePopup === schedule.id ? null : schedule.id)}>
                                                        <FaEllipsisV />
                                                    </div>
                                                    
                                                    {/* Status Change Popup */}
                                                    {activePopup === schedule.id && (
                                                        <div className="absolute right-8 top-0 bg-white shadow-lg rounded-md border border-gray-200 py-2 z-50">
                                                            <button 
                                                                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-[#F9C80E]"
                                                                onClick={() => handleStatusUpdate(schedule.id, "Pending")}
                                                            >
                                                                Pending
                                                            </button>
                                                            <button 
                                                                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-[#22CAAD]"
                                                                onClick={() => handleStatusUpdate(schedule.id, "Complete")}
                                                            >
                                                                Complete
                                                            </button>
                                                            <button 
                                                                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-[#EB3D4D]"
                                                                onClick={() => handleStatusUpdate(schedule.id, "Cancel")}
                                                            >
                                                                Cancel
                                                            </button>
                                                            <button 
                                                                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-[#004D49] "
                                                                onClick={() => handleStatusUpdate(schedule.id, "Active")}
                                                            >
                                                                Active
                                                            </button>
                                                        </div>
                                                    )}
                                                </td>
                                            </>
                                        )}

                                        {/* Coach List */}
                                        {coachList && (
                                            <>
                                                <td className="p-3 inter font-bold">{schedule.id}</td>
                                                <td className="p-3">{schedule.orderId}</td>
                                                <td className="p-3 flex items-center gap-3">
                                                    <Image
                                                        src={schedule.profile}
                                                        alt={schedule.name}
                                                        width={30}
                                                        height={30}
                                                        className="rounded-full"
                                                    />
                                                    {schedule.name}
                                                </td>
                                                <td className="p-3">{schedule.type}</td>
                                                <td className="p-3">{schedule.date}</td>
                                                <td className="p-3">{schedule.serviceNo}</td>
                                                <td className="p-3">{schedule.cost}</td>
                                                <td className="p-3">{schedule.location}</td>
                                                <td className="p-3 text-gray-500 cursor-pointer">
                                                    <FaEllipsisV />
                                                </td>
                                                {/* <td className="p-3">{schedule.timeLeft}</td> */}
                                            </>
                                        )}
                                        {/* Consumer List */}
                                        {(consumer && !report) && (
                                            <>
                                                <td className="p-3 inter font-bold">{schedule.id}</td>
                                                <td className="p-3">{schedule.orderId}</td>
                                                <td className="p-3 flex items-center gap-3">
                                                    <Image
                                                        src={schedule.profile}
                                                        alt={schedule.name}
                                                        width={30}
                                                        height={30}
                                                        className="rounded-full"
                                                    />
                                                    {schedule.name}
                                                </td>
                                                <td className="p-3">{schedule.date}</td>
                                                <td className="p-3">{schedule.assignedCoach}</td>
                                                <td className="p-3">{schedule.serviceNo}</td>
                                                <td className="p-3">{schedule.cost}</td>
                                                <td className="p-3">{schedule.location}</td>
                                                <td className="p-3 text-gray-500 cursor-pointer">
                                                    <FaEllipsisV />
                                                </td>
                                            </>
                                        )}
                                        {/* Report List */}
                                        {report && (
                                            <>
                                                <td className="p-3 inter font-bold">{schedule.id}</td>
                                                <td className="p-3">{schedule.orderId}</td>
                                                <td className="p-3">{schedule.profile}</td>
                                                <td className="p-3">{schedule.type}</td>
                                                <td className="p-3">{schedule.location}</td>
                                                <td className="p-3">{schedule.date}</td>

                                                <td className="p-3">
                                                    <button className="px-6 py-[10px] border inter rounded-[4px] text-[#004D49] border-[#004D49] hover:bg-[#004D49] hover:text-white transition">
                                                        View Report
                                                    </button>
                                                </td>
                                                <td className="p-3 text-gray-500 cursor-pointer">
                                                    <FaEllipsisV />
                                                </td>
                                            </>
                                        )}


                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {/* Update pagination component */}
            {appointment ? (
                <div className="mt-6">
                    <PaginationComponent
                        currentPage={currentPage}
                        totalPages={getTotalPages()}
                        onPageChange={handlePageChange}
                    />
                </div>
            ) : (
                <Pagination className="mt-6">
                    <PaginationContent className='gap-2 '>
                        <PaginationItem>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink className='bg-[#D1DFDE] w-8 h-8 px-[16px] py-3 rounded-[8px] text-[#004D49] border-[#004D49]' isActive href="#">1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink className='bg-[#D1DFDE] w-8 h-8 px-[16px] py-3 rounded-[8px] text-[#004D49] border-[#004D49]' href="#" >
                                2
                            </PaginationLink>
                        </PaginationItem>
                        <PaginationItem className='bg-[#D1DFDE] w-8 h-8 flex items-center justify-center rounded-[8px] text-[#004D49] border-[#004D49]'>
                            <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink className='bg-[#D1DFDE] w-8 h-8 px-[16px] py-3 rounded-[8px] text-[#004D49] border-[#004D49]' href="#">10</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationNext className=' ' href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            )}
        </div>
    );
};

export default CommonUserList;




interface schedulesAdmin {
    id: string;
    orderId: string;
    profile: string;
    name: string;
    type: string;
    time: string;
    timeLeft: string;
    date: string;
    assignedCoach: string;
    serviceNo: string;
    cost: string;
    location: string;
    more: string;
    status: string;
}

const schedulesAdmin = [
    {
        id: "01",
        orderId: "#FUP121312424",
        profile: "/Ellipse.png",
        name: "Isagi Yoichi",
        assignedCoach: "Marvin McKinney",
        serviceNo: "05",
        cost: "$300K",
        location: "Bangladesh",
        more: "View",
        type: "Doctor",
        time: "08:30 am",
        timeLeft: "1 hr left",
        date: "2023-12-25",
        status: "Pending"

    },
    {
        id: "02",
        orderId: "#ECG121312424",
        profile: "/Ellipse.png",
        name: "Laeonardo Decaprio",
        type: "Gym Trainer",
        time: "11:30 am",
        timeLeft: "1 hr 2 min",
        date: "2023-12-25",
        assignedCoach: "Annette Black",
        serviceNo: "03",
        cost: "$300K",
        location: "India",
        more: "View",
        status: "Complete"
    },
    {
        id: "03",
        orderId: "#FUPECG312424",
        profile: "/Ellipse.png",
        name: "Kaiser Brown",
        type: "Coach",
        time: "03:30 pm",
        timeLeft: "1 day left",
        date: "2023-12-25",
        assignedCoach: "Guy Hawkins",
        serviceNo: "02",
        cost: "$654K",
        location: "Pakistan",
        more: "View",
        status: "Cancel"
    },
    {
        id: "05",
        orderId: "#FUPECG322424",
        profile: "/Ellipse.png",
        name: "Stephanie Nicol",
        type: "Doctor",
        time: "08:30 pm",
        timeLeft: "1 hr 2 min",
        date: "2023-12-25",
        assignedCoach: "Guy Hawkins",
        serviceNo: "01",
        cost: "$300K",
        location: "Nepal",
        more: "View",
        status: "Pending"
    },
    {
        id: "06",
        orderId: "#FUPECG322424",
        profile: "/Ellipse.png",
        name: "Iva Ryan",
        type: "Trainer",
        time: "10:30 am",
        timeLeft: "1 hr 2 min",
        date: "2023-12-25",
        assignedCoach: "Theresa Webb",
        serviceNo: "06",
        cost: "$874K",
        location: "India",
        more: "View",
        status: "Complete"
    },
    {
        id: "07",
        orderId: "#FUPECG322424",
        profile: "/Ellipse.png",
        name: "Dennis Callis",
        type: "Coach",
        time: "10:30 am",
        timeLeft: "1 hr 2 min",
        date: "2023-12-25",
        assignedCoach: "Leslie Alexander",
        serviceNo: "07",
        cost: "$874K",
        location: "UK",
        more: "View",
        status: "Cancel"
    },
    {
        id: "08",
        orderId: "#FUPECG322424",
        profile: "/Ellipse.png",
        name: "Dennis Callis",
        type: "Coach",
        time: "10:30 am",
        timeLeft: "1 hr 2 min",
        date: "2023-12-25",
        assignedCoach: "Leslie Alexander",
        serviceNo: "07",
        cost: "$874K",
        location: "UK",
        more: "View",
        status: "Cancel"
    },
    {
        id: "09",
        orderId: "#FUPECG322425",
        profile: "/Ellipse.png",
        name: "Sarah Johnson",
        type: "Trainer",
        time: "11:00 am",
        timeLeft: "45 min",
        date: "2023-12-26",
        assignedCoach: "Michael Scott",
        serviceNo: "08",
        cost: "$1.2M",
        location: "USA",
        more: "View",
        status: "Pending"
    },
    {
        id: "10",
        orderId: "#FUPECG322426",
        profile: "/Ellipse.png",
        name: "Robert Brown",
        type: "Mentor",
        time: "09:15 am",
        timeLeft: "30 min",
        date: "2023-12-27",
        assignedCoach: "Angela White",
        serviceNo: "09",
        cost: "$965K",
        location: "Canada",
        more: "View",
        status: "Completed"
    },
    {
        id: "11",
        orderId: "#FUPECG322427",
        profile: "/Ellipse.png",
        name: "Emily Carter",
        type: "Coach",
        time: "02:00 pm",
        timeLeft: "1 hr",
        date: "2023-12-28",
        assignedCoach: "James Wilson",
        serviceNo: "10",
        cost: "$755K",
        location: "Australia",
        more: "View",
        status: "Active"
    },
    {
        id: "12",
        orderId: "#FUPECG322428",
        profile: "/Ellipse.png",
        name: "William Turner",
        type: "Trainer",
        time: "04:45 pm",
        timeLeft: "50 min",
        date: "2023-12-29",
        assignedCoach: "Samantha Green",
        serviceNo: "11",
        cost: "$890K",
        location: "Germany",
        more: "View",
        status: "Cancel"
    },
    {
        id: "13",
        orderId: "#FUPECG322429",
        profile: "/Ellipse.png",
        name: "Sophia Martinez",
        type: "Mentor",
        time: "03:30 pm",
        timeLeft: "20 min",
        date: "2023-12-30",
        assignedCoach: "David Clark",
        serviceNo: "12",
        cost: "$1.1M",
        location: "France",
        more: "View",
        status: "Pending"
    },
    {
        id: "14",
        orderId: "#FUPECG322430",
        profile: "/Ellipse.png",
        name: "Jackson Lee",
        type: "Coach",
        time: "08:00 am",
        timeLeft: "1 hr 10 min",
        date: "2024-01-01",
        assignedCoach: "Olivia Adams",
        serviceNo: "13",
        cost: "$920K",
        location: "Japan",
        more: "View",
        status: "Active"
    },
    {
        id: "15",
        orderId: "#FUPECG322431",
        profile: "/Ellipse.png",
        name: "Ava Rodriguez",
        type: "Trainer",
        time: "07:45 am",
        timeLeft: "40 min",
        date: "2024-01-02",
        assignedCoach: "Ethan Thomas",
        serviceNo: "14",
        cost: "$999K",
        location: "Spain",
        more: "View",
        status: "Completed"
    },
    {
        id: "16",
        orderId: "#FUPECG322432",
        profile: "/Ellipse.png",
        name: "Liam Anderson",
        type: "Mentor",
        time: "06:20 pm",
        timeLeft: "25 min",
        date: "2024-01-03",
        assignedCoach: "Isabella Walker",
        serviceNo: "15",
        cost: "$845K",
        location: "Italy",
        more: "View",
        status: "Pending"
    },
    {
        id: "17",
        orderId: "#FUPECG322433",
        profile: "/Ellipse.png",
        name: "Emma Scott",
        type: "Coach",
        time: "12:30 pm",
        timeLeft: "1 hr 30 min",
        date: "2024-01-04",
        assignedCoach: "Mason White",
        serviceNo: "16",
        cost: "$1.3M",
        location: "Brazil",
        more: "View",
        status: "Active"
    },
    {
        id: "18",
        orderId: "#FUPECG322434",
        profile: "/Ellipse.png",
        name: "Benjamin Clark",
        type: "Trainer",
        time: "05:10 pm",
        timeLeft: "55 min",
        date: "2024-01-05",
        assignedCoach: "Mia Harris",
        serviceNo: "17",
        cost: "$870K",
        location: "Mexico",
        more: "View",
        status: "Cancel"
    },
    {
        id: "19",
        orderId: "#FUPECG322435",
        profile: "/Ellipse.png",
        name: "Charlotte Hall",
        type: "Mentor",
        time: "01:40 pm",
        timeLeft: "35 min",
        date: "2024-01-06",
        assignedCoach: "Lucas Nelson",
        serviceNo: "18",
        cost: "$910K",
        location: "India",
        more: "View",
        status: "Completed"
    },
    {
        id: "20",
        orderId: "#FUPECG322436",
        profile: "/Ellipse.png",
        name: "Daniel Young",
        type: "Coach",
        time: "09:50 am",
        timeLeft: "1 hr 15 min",
        date: "2024-01-07",
        assignedCoach: "Emma Mitchell",
        serviceNo: "19",
        cost: "$820K",
        location: "China",
        more: "View",
        status: "Pending"
    },
    {
        id: "21",
        orderId: "#FUPECG322437",
        profile: "/Ellipse.png",
        name: "Harper Wright",
        type: "Trainer",
        time: "11:55 am",
        timeLeft: "50 min",
        date: "2024-01-08",
        assignedCoach: "William Brown",
        serviceNo: "20",
        cost: "$860K",
        location: "South Korea",
        more: "View",
        status: "Active"
    },
    {
        id: "22",
        orderId: "#FUPECG322438",
        profile: "/Ellipse.png",
        name: "Elijah King",
        type: "Mentor",
        time: "03:15 pm",
        timeLeft: "1 hr 5 min",
        date: "2024-01-09",
        assignedCoach: "Sophia Carter",
        serviceNo: "21",
        cost: "$890K",
        location: "Netherlands",
        more: "View",
        status: "Completed"
    }

];