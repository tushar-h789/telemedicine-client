"use client"

import React from 'react';
import { useGetAllFilteredCoachesQuery } from '@/src/redux/api/allCoachApi';
import { useRouter } from 'next/navigation';


const ratedData = {
    title: "Top Rated",
}

const Suggestedcoach = () => {

    const router = useRouter()
    const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

    //this api should not be used here cause it has filtered coaches like top rated coaches

    const { data: coachServices, isLoading } = useGetAllFilteredCoachesQuery(undefined); 

    //   console.log(coachServices[1]?.banner, "coachServices");
    const handleCardClick = (id) => {
        router.push(`/profile-details/${id}`);
      };
    

    return (
        <div>
            <div className='container mx-auto 2xl:px-0 px-5 lg:py-[120px] md:py-[100px] py-[60px]'>
                <div className='flex flex-col items-center'>
                    <h1 className='text-[#004D49] dmSerif text-[32px] md:text-[48px] lg:text-[64px] leading-[120%] text-center'>
                        Our Top Rated  & Suggested Coach
                    </h1>
                    <p className='text-[#58545E] inter text-[16px] font-normal leading-[180%] max-w-[682px] mt-2 text-center'>
                        Explore a variety of services offered by experienced coaches, dedicated to helping you achieve your personal and professional goals.
                    </p>
                </div>
                {isLoading ? (
                    <div className="w-32 h-10 bg-gray-300 rounded animate-pulse"></div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-10 md:mt-8 mt-6'>
                        {coachServices?.slice(0,4).map((coach) => (
                            <div key={coach?.id}
                                className="relative flex rounded-[12px] cursor-pointer"
                                onClick={()=> handleCardClick(coach?.id)} 
                                style={{
                                    background: `linear-gradient(180deg, rgba(0, 0, 0, 0.00) 35.08%, rgba(0, 0, 0, 0.50) 77.71%),url(${imageUrl}/storage/avatar/${encodeURIComponent(coach?.avatar)}) `,
                                    // backgroundImage:`  url(${imageUrl}/storage/avatar/${encodeURIComponent(coach?.avatar)})`,
                                    // backgroundColor: 'lightgray',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    backgroundRepeat: 'no-repeat',
                                    height: '400px',
                                    width: '100%',
                                    position: 'relative'
                                }}
                            >
                                <div className='absolute top-[10px] left-[10px] right-0  ' >
                                    <span className='text-[#58545E] inter text-sm font-normal leading-[160%] bg-white rounded-[51px] py-[2px] px-[10px]'>{ratedData.title}</span>
                                </div>
                                {/* <img
                                    src={`${imageUrl}/storage/avatar/${coach?.avatar}`}
                                    alt={`${coach?.name || 'Coach'} Banner`}
                                    className="w-full h-full object-cover"
                                 
                                /> */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 ">
                                    <h2 className="text-white dmSerif text-[24px] md:text-[28px] lg:text-[32px] leading-[130%]">{coach.name}</h2>
                                    <p className="text-white inter text-[16px] mt-1 font-normal leading-[180%]">{coach.categories}</p>
                                </div>
                            </div>
                        )).sort(() => Math.random() - 0.5)}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Suggestedcoach;