import React from 'react';
import Image from 'next/image';
import img from "@/public/explore image.png"
// import bg from "@/public/Layer 1.png"

const services = [
    {
        title: "Life Coach",
        description:
            "Gain clarity, overcome obstacles, and achieve personal goals with expert life coaching support.",
    },
    {
        title: "Nutrition Coach",
        description:
            "Improve your eating habits and reach health goals with personalized nutrition coaching.",
    },
    {
        title: "Wellness Coach",
        description:
            "Achieve balance in life and improve overall well-being through holistic wellness coaching.",
    },
    {
        title: "Financial Coach",
        description:
            "Master budgeting, save effectively, and achieve financial freedom with expert financial coaching.",
    },
];

const ExploreService = () => {
    return (
        <div className='relative overflow-hidden' style={{ backgroundImage: `url("")`,backgroundPosition: '' }}>
            {/* <Image src={bg} alt='explore image' className='absolute w-[2496px] -top-[190px] h-[1248px] opacity-[.1]' /> */}
            <div className='max-w-[1200px] relative z-10 mx-auto lg:py-[120px] 2xl:px-0 px-5 md:py-[100px] py-[60px]'>
                <div className="flex gap-[40px]">
                    <div className='flex flex-col lg:max-w-[650px]'>
                        <p className=' inter text-[16px] text-[#58545E] font-normal '>Service</p>
                        <h2 className='text-[#004D49] dmSerif text-[48px] md:text-[48px] leading-[120%]'>Explore Our Services</h2>
                        <p className='text-[#58545E] inter text-[16px] font-normal mt-4 leading-[180%]'>Explore a variety of services offered by experienced coaches, dedicated to helping you achieve your personal and professional goals.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px] mt-4 ">
                            {services.map((service, index) => (
                                <div key={index} className={`flex flex-col items-center border rounded-[10px] p-6 group hover:bg-[#004D49]  transition-all duration-300 border-[#E6E6E6] bg-white`}>
                                    <h3 className={`dmSerif text-[32px] leading-[130%] text-[#004D49] group-hover:text-white mb-4`}>{service.title}</h3>
                                    <p className={`inter text-[#58545E] leading-[180%]  text-[18px] group-hover:text-white font-normal text-center`}>{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='h-auto lg:block hidden'>
                        <Image src={img} alt='explore image' className='w-full h-full object-cover' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExploreService;