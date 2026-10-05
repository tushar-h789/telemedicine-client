import React from 'react';
import Image from 'next/image';
import img1 from "@/public/about-img1.png"
import img2 from "@/public/about-img2.png"
import { BsFillCheckCircleFill } from "react-icons/bs";
import Link from 'next/link';

const AboutCompany = () => {
    return (
        <div className='bg-[#E6EDED]'>
            <div className='max-w-[1200px] mx-auto lg:py-[120px] 2xl:px-0 px-5 md:py-[100px] py-[60px]'>
                <div className="flex flex-col lg:flex-row gap-[55px]">
                    <div className="w-full lg:w-[588px] flex justify-center items-center rounded-lg">
                        <div className="flex h-full w-full md:gap-4 gap-2 lg:gap-0  lg:relative">
                            <div className='lg:absolute top-0 left-0'>
                                <Image
                                    src={img2}
                                    alt="Coaching session"
                                    className="rounded-lg max-w-full h-auto"
                                />
                            </div>
                            <div className='lg:absolute bottom-0 right-0'>
                                <Image
                                    src={img1}
                                    alt="Virtual meeting"
                                    className="rounded-lg max-w-full h-auto"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="w-full lg:w-[557px] flex flex-col justify-center">
                        <p className='text-[#58545E] inter text-[16px] font-normal leading-[180%] '>About our company</p>
                        <h2 className="text-[#004D49] dmSerif leading-[120%] lg:text-[48px] md:text-[36px] text-[32px]">A Coaching Platform Built for Your Success</h2>
                        <p className="text-[#58545E] mt-4 inter md:text-[18px] text-[16px] font-normal leading-[180%]">
                            At Tive Coaching, we believe in the transformative power of connection. Our mission is to
                            bridge the gap between clients and the most competent, compassionate, and understanding
                            coaches. We understand that every journey is unique, and finding the right guide can make all the
                            difference...
                        </p>
                        <ul className="flex mt-4 flex-col gap-4 text-[#58545E] inter">
                            <li className='flex items-center gap-2 md:text-lg text-base leading-[180%]'><BsFillCheckCircleFill className='text-[#004D49]' /> <span className='text-[#58545E]'>Browse coaches by region and expertise.</span></li>
                            <li className='flex items-center gap-2 md:text-lg text-base leading-[180%]'><BsFillCheckCircleFill className='text-[#004D49]' /> <span className='text-[#58545E]'>Book virtual sessions directly from their profile.</span></li>
                            <li className='flex gap-2 md:text-lg text-base leading-[180%]'><div className='mt-2'><BsFillCheckCircleFill className='text-[#004D49]' /></div> <span className='text-[#58545E]'>Secure payment and scheduling features for a seamless experience.</span></li>
                        </ul>
                        <div className='mt-8 flex flex-start'>
                            <Link href="/login" className="cursor-pointer">
                                <span className='px-[28px] py-3 inter text-[16px] lg:text-[18px] leading-[180%] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium'>Read More</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutCompany;