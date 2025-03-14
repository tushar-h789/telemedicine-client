"use client"

import React, { useState, useEffect } from 'react';
import HeaderCardComponent from '@/app/(dashboard)/dashboard/_components/_sharedComponent/HeaderCardComponent';
import coachCardData from "@/app/(dashboard)/dashboard/(coach)/coach/coachCardData/coachCardData"
import DashBoardCoachList from '@/app/(dashboard)/dashboard/_components/_sharedComponent/DashBoardCoachList';
import { Calendar } from '@/components/ui/calendar';
import UpcomingAppointments from '../../_home/_appointmentCard/AppointMentCardComponent';
import IncomeChart from '../../(coach)/coach/ChartComponent/chartComponent';
import AppointmentRequests from '../../(coach)/coach/ChartComponent/Home/AppointmentRequest';

const CoachDashboard = () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date())
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading delay
        setTimeout(() => {
            setIsLoading(false);
        }, 1500);
    }, []);

    return (
        <div>
            <header>
                {isLoading ? (
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="bg-white p-6 rounded-[12px] animate-pulse">
                                <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
                                <div className="h-8 bg-gray-300 rounded w-3/4"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <HeaderCardComponent cardData={coachCardData} arrowIcon={false} />
                )}
            </header>
            <div className=' mt-5'>
                {/* Chart and Calendar */}
                <div className=' flex flex-col gap-5 '>
                    <div className="flex lg:flex-row flex-col gap-3">
                        {/* Chart */}
                        <div className='bg-white rounded-[12px] lg:w-[69%] lg:pt-[20px] md:pt-[16px] pt-5  lg:px-[20px] md:px-[16px] px-5 order-2 lg:order-1'>
                            {isLoading ? (
                                <div className="h-[300px] bg-gray-300 animate-pulse rounded"></div>
                            ) : (
                                <IncomeChart />
                            )}
                        </div>

                        {/* Calendar */}
                        <div className='bg-white rounded-[12px] lg:w-[31%] order-1 lg:order-2'>
                            {isLoading ? (
                                <div className="h-[300px] bg-gray-300 animate-pulse rounded"></div>
                            ) : (
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    // Pass the disabled prop
                                    className=""
                                    showOutsideDays={true}
                                    onDayClick={(date) => console.log(date)}
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* Hired Coaches and Upcoming Appointments */}
                <div className=' flex lg:flex-row flex-col gap-5'>
                    <div className='lg:w-[69%] mt-4 '>
                        {isLoading ? (
                            <div className="bg-white p-6 rounded-[12px]">
                                <div className="h-6 bg-gray-300 w-1/4 rounded mb-4 animate-pulse"></div>
                                <div className="space-y-3">
                                    {[1, 2, 3].map((item) => (
                                        <div key={item} className="h-16 bg-gray-300 rounded animate-pulse"></div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <DashBoardCoachList title="Consumer List" />
                        )}
                    </div>

                    {/* Upcoming Appointments */}
                    <div className=' flex md:flex-row lg:flex-col flex-col gap-5  mt-4 lg:w-[31%] '>
                        {isLoading ? (
                            <>
                                <div className='w-full bg-white md:p-5 p-2 rounded-[12px]'>
                                    <div className="h-6 bg-gray-300 w-3/4 rounded mb-4 animate-pulse"></div>
                                    <div className="space-y-3">
                                        {[1, 2].map((item) => (
                                            <div key={item} className="h-20 bg-gray-300 rounded animate-pulse"></div>
                                        ))}
                                    </div>
                                </div>
                                <div className='w-full bg-white md:p-5 p-2 rounded-[12px]'>
                                    <div className="h-6 bg-gray-300 w-3/4 rounded mb-4 animate-pulse"></div>
                                    <div className="space-y-3">
                                        {[1, 2].map((item) => (
                                            <div key={item} className="h-20 bg-gray-300 rounded animate-pulse"></div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className='w-full bg-white md:p-5 p-2 rounded-[12px]'>
                                    <AppointmentRequests />
                                </div>
                                <div className='w-full rounded-[12px] bg-white md:p-5 p-2'>
                                    <UpcomingAppointments />
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoachDashboard;