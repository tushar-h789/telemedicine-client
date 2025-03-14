"use client"

import React, { useState, useEffect } from 'react';
import HeaderCardComponent from '@/app/(dashboard)/dashboard/_components/_sharedComponent/HeaderCardComponent';
import adminCardData from "@/app/(dashboard)/dashboard/(admin)/_adminCardData/adminCardData"
 
import DonutChart from '@/app/(dashboard)/dashboard/(admin)/admin/_donutChart/DonutChart';
import AdminDashboardChart from '../../(admin)/admin/AdminDashboarChart/AdminDashboardChart';
import CommonUserList from '../../(admin)/Admin-user-list/CommonUserList';
const AdminDashboard = () => {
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
                    <HeaderCardComponent cardData={adminCardData} arrowIcon={true} />
                )}
            </header>
            
            <div className='mt-5'>
                {/* Chart and Calendar */}
                <div className='flex flex-col gap-5'>
                    <div className="flex lg:flex-row flex-col gap-3">
                        {/* Chart */}
                        <div className='bg-white rounded-[12px] lg:w-[69%] lg:pt-[20px] md:pt-[16px] pt-5 lg:px-[20px] md:px-[16px] px-5 order-2 lg:order-1'>
                            {isLoading ? (
                                <div className="h-[300px] bg-gray-300 animate-pulse rounded"></div>
                            ) : (
                                <AdminDashboardChart />
                            )}
                        </div>

                        {/* Calendar */}
                        <div className='bg-white rounded-[12px] lg:w-[31%] order-1 lg:order-2'>
                            <div className='p-5'>
                                {isLoading ? (
                                    <div className="h-[200px] bg-gray-300 animate-pulse rounded"></div>
                                ) : (
                                    <DonutChart />
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Hired Coaches and Upcoming Appointments */}
                <div className=''>
                    <div className='mt-4'>
                        {isLoading ? (
                            <div className="bg-white p-6 rounded-[12px]">
                                <div className="h-6 bg-gray-300 w-1/4 rounded mb-4 animate-pulse"></div>
                                <div className="space-y-3">
                                    {[1, 2, 3].map((item) => (
                                        <div key={item} className="h-12 bg-gray-300 rounded animate-pulse"></div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <CommonUserList title="Appointment List" />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;