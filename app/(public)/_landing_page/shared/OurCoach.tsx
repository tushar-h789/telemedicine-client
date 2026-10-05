"use client";

import React, { useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Navigation } from "swiper/modules";
import { MdOutlineNavigateNext } from "react-icons/md";
import { MdOutlineNavigateBefore } from "react-icons/md";
import { Swiper as SwiperClass } from "swiper";
import { useRouter } from "next/navigation";

interface Coach {
    name: string;
    title: string;
    id:string;
    imageUrl: {
        src: string;
    };
    rating: string;
}

interface CoachesData {
    heading: string;
    title: string;
    description: string;
    menu: { text: string }[] | null;
}


const OurCoach = ({ coachesDataTest, coachesData }: { coachesDataTest: CoachesData; coachesData: Coach[]; }) => {


    const [selectedTitle, setSelectedTitle] = useState<string>('All');
    const router = useRouter();
    const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);

    const filteredCoaches = useMemo(() => {
        if (selectedTitle === 'All') {
            return coachesData;
        }
        return coachesData.filter(coach =>
            Array.isArray(coach.title) && coach.title.some((t) => t.toLowerCase() === selectedTitle.toLowerCase()
            )
            //first check condition is it array or not. if array then render coach.title?.includes(selectedTitle) or coach.title?.some((t) => t === selectedTitle) 
            //  //here toLowerCase added to convert selectedTitle and coachTitle to make lowercase ##
        );
    }, [selectedTitle, coachesData]);


    // Duplicate the coachesData array to ensure there are enough slides
    const duplicatedCoachesData = [...filteredCoaches];


    const handleCardClick = (id) => {
        router.push(`/profile-details/${id}`);
      };
    

    return (
        <div className="bg-[#E6EDED]">
            <div className="container mx-auto 2xl:px-0 px-5 lg:py-[120px] md:py-[100px] py-[60px]">
                <p className="text-[#06000F] inter text-[16px] font-normal leading-[180%] text-center">
                    {coachesDataTest.heading}
                </p>
                <h1 className="text-[#004D49] lg:text-[48px] md:text-[36px] text-[32px] dmSerif leading-[120%] mb-2 text-center">
                    {coachesDataTest.title}
                </h1>
                <p className="text-center inter  max-w-[628px] mx-auto text-lg leading-[180%] text-[#58545E]">
                    {coachesDataTest.description}
                </p>
                {coachesDataTest.menu && (
                    <div className="flex flex-wrap gap-2 justify-center lg:mt-8 md:mt-6 mt-4 mb-10">
                        {coachesDataTest.menu.map((menu, index: number) => (
                            <div key={index} >
                                <div className="">
                                    <button
                                        onClick={() => setSelectedTitle(menu.text)}
                                        className={`px-[24px] py-2 lg:text-[18px] text-[16px] leading-[180%] border 
                                     ${selectedTitle === menu.text ? 'bg-[#004D49] text-white border-[#004D49]' : 'text-[#004D49] hover:bg-[#004d494d] hover:text-[#004D49] hover:border-white'}
                                    rounded-[100px] font-medium cursor-pointer`}
                                    >
                                        {menu.text}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Swiper Container */}
                <div className="relative lg:mt-10 md:mt-8 mt-6">
                    <Swiper
                        onSwiper={setSwiperInstance}
                        spaceBetween={20}
                        slidesPerView={4}
                        loop={true}
                        pagination={false}
                        navigation={false}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 4 },
                        }}
                        modules={[Pagination, Navigation]}
                        className="mySwiper"
                    >
                        {duplicatedCoachesData?.map((coach: Coach) => (
                            <SwiperSlide key={coach?.id}>
                                <div
                                    className="relative flex rounded-[12px] cursor-pointer"
                                    onClick={()=> handleCardClick(coach?.id)} 
                                    style={{
                                        background: `linear-gradient(180deg, rgba(0, 0, 0, 0.00) 35.08%, rgba(0, 0, 0, 0.50) 77.71%), url(${coach?.imageUrl?.src})`,
                                        // backgroundImage:`url(${coach.imageUrl.src})`,
                                        // backgroundColor: "lightgray",
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                        backgroundRepeat: "no-repeat",
                                        height: "400px",
                                        width: "100%",
                                        position: "relative",
                                    }}
                                >
                                    {coach.rating && (
                                        <div className='absolute top-[10px] left-[10px] right-0  '>
                                            <span className='text-[#58545E] capitalize inter text-sm font-normal leading-[160%] bg-white rounded-[51px] py-[2px] px-[10px]'>{coach.rating}</span>
                                        </div>
                                    )}
                                    <div className="absolute bottom-0 left-0 right-0 p-4 ">
                                        <h2 className="text-white dmSerif text-[24px] md:text-[28px] lg:text-[32px] leading-[130%]">
                                            {coach.name}
                                        </h2>
                                        <p className="text-white inter text-[16px] font-normal leading-[180%]">
                                            {Array.isArray(coach.title) ? coach.title.join(", ") : coach.title}
                                        </p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Navigation Buttons */}
                    <button
                        className="absolute cursor-pointer top-1/2 -left-5 -translate-y-1/2 bg-white hover:bg-[#004D49] transition-all duration-300 w-10 h-10 rounded-full z-50"
                        onClick={() => swiperInstance?.slidePrev()}
                    >
                        <MdOutlineNavigateBefore className="text-[#004D49] hover:text-white text-[22px] w-full h-full flex items-center justify-center" />
                    </button>
                    <button
                        className="absolute cursor-pointer top-1/2 -right-5 -translate-y-1/2 bg-white hover:bg-[#004D49] transition-all duration-300 w-10 h-10 rounded-full z-50"
                        onClick={() => swiperInstance?.slideNext()}
                    >
                        <MdOutlineNavigateNext className="text-[#004D49] hover:text-white text-[22px] w-full h-full flex items-center justify-center" />
                    </button>
                </div>
                {coachesDataTest.title === "All Coach" && (
                    <div className="flex justify-center lg:mt-12 md:mt-10 mt-6">
                        <div >
                            <button className="cursor-pointer" onClick={() => router.push('/coach-list')}>
                                <span className='px-[28px] py-3 inter text-[16px] lg:text-[18px] leading-[180%] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium'>See All</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OurCoach;
