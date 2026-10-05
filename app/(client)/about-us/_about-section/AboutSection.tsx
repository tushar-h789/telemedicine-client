import React from 'react';
import Image from 'next/image';
import { BsFillCheckCircleFill } from "react-icons/bs";

import aboutus from '@/public/aboutus.png'


const AboutSection: React.FC = () => {
    return (
        <div className="max-w-[1200px] mx-auto px-5 2xl:px-0 lg:py-[120px] md:py-[80px] py-[60px] inter">
            {/* First Section: Text Left, Image Right */}
            <div className="grid md:grid-cols-2 lg:gap-[54px] md:gap-[32px] gap-[24px] items-center">
                {/* Text Section - Left Side */}
                <div>
                    <p className='text-[#58545E] text-base leading-[180%] '>About us</p>
                    <h2 className="text-[#004D49] dmSerif lg:text-[48px] md:text-[32px] text-[24px] mb-4 leading-[120%]">
                        A Coaching Platform Built for Your Success
                    </h2>
                    <div className='flex flex-col lg:gap-8 md:gap-4 gap-2 text-[#58545E] lg:text-lg md:text-sm text-base leading-[180%]'>
                        <p className="">
                            At True Coaching, we believe in the transformative power of meaningful connections. Our mission is to bridge the gap between individuals and the most compassionate, competent, and understanding coaches, empowering you to unlock your full potential.
                        </p>
                        <p className="">
                            We know that every journey is unique, and finding the right guide to your goals can make all the difference.
                        </p>
                    </div>
                </div>

                {/* Image Section - Right Side */}
                <div className="relative">
                    <div className="">
                        <Image
                            src={aboutus}
                            alt="Coaching Platform"
                            className="object-cover rounded-lg shadow-lg"
                        />
                    </div>
                </div>
            </div>

            {/* Second Section: Image Left, Text Right */}
            <div className="grid md:grid-cols-2 lg:gap-12 md:gap-8 gap-4 items-center lg:mt-12 mt-8">
                {/* Image Section - Left Side */}
                <div className="order-2 md:order-1">
                    <div className="">
                        <Image
                            src={aboutus}
                            alt="Coaching Platform"
                            className="object-cover rounded-lg shadow-lg"
                        />
                    </div>
                </div>

                {/* Text Section - Right Side */}
                <div className="order-1 md:order-2 mt-10 md:mt-0">
                    <p className="lg:text-lg md:text-sm text-base leading-[180%] text-[#58545E]">
                        That&apos;s why our coaches are more than just professionals in their fields; they are people who have walked similar paths, faced challenges, and emerged stronger.
                    </p>

                    <div className="">
                    <ul className="flex mt-4 flex-col gap-4 text-[#58545E] inter">
                            <li className='flex items-center gap-2 lg:text-lg md:text-sm text-base leading-[180%]'><BsFillCheckCircleFill className='text-[#004D49]' /> <span className='text-[#58545E]'>Browse coaches by region and expertise.</span></li>
                            <li className='flex items-center gap-2 lg:text-lg md:text-sm text-base leading-[180%]'><BsFillCheckCircleFill className='text-[#004D49]' /> <span className='text-[#58545E]'>Book virtual sessions directly from their profile.</span></li>
                            <li className='flex gap-2 lg:text-lg md:text-sm text-base leading-[180%]'><div className='mt-2'><BsFillCheckCircleFill className='text-[#004D49]' /></div> <span className='text-[#58545E]'>Secure payment and scheduling features for a seamless experience.</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutSection;