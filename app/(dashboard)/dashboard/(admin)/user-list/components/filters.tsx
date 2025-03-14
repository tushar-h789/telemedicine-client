import { UserListFiltersProps } from '@/app/interface/UserListFiltersProps';
import React from 'react';
import { IoIosArrowDown } from "react-icons/io";



const UserListFilters = ({
    showMonths,
    setShowMonths,
    selectedMonth,
    setSelectedMonth,
    listType,
    months
}: UserListFiltersProps) => {
    return (
        <div className="relative months-dropdown-container">
            <button
                onClick={() => setShowMonths(!showMonths)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#19203166] bg-white inter    border border-[#19203166] rounded-md hover:bg-gray-50 cursor-pointer"
            >
                {selectedMonth}
                <span className={`transition-transform duration-200 ${showMonths ? 'rotate-180' : ''}`}>
                    <IoIosArrowDown />
                </span>
            </button>
            
            {showMonths && (
                <div className="absolute right-0 mt-1 w-48 h-[300px] overflow-y-auto bg-white border border-gray-200 rounded-md shadow-lg z-20">
                    <button
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => {
                            setSelectedMonth(listType === "Appointment List" ? "All Appointments" : listType === "Consumer List" ? "All consumers" : "All coaches");
                            setShowMonths(false);
                        }}
                    >
                        {listType === "Appointment List" ? "All Appointments" : listType === "Consumer List" ? "All consumers" : "All coaches"}
                    </button>
                    {months.map((month) => (
                        <button
                            key={month}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                                setSelectedMonth(month);
                                setShowMonths(false);
                            }}
                        >
                            {month}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserListFilters; 