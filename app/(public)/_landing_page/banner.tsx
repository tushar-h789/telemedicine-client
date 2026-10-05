'use client'

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import img from '@/public/landingBanner.png'
import img2 from '@/public/homeBanner.png'

import elipsis1 from "@/public/home/Ellipse 1.png"
import elipsis2 from "@/public/home/Ellipse 2.png"
import elipsis3 from "@/public/home/Ellipse 3.png"
import elipsis4 from "@/public/home/Ellipse 4.png"
import { FaPlus } from "react-icons/fa6";

const Banner = () => {
    const [backgroundImage, setBackgroundImage] = React.useState(img2); // Default to img2

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 1280) {
                setBackgroundImage(img); // Set to img1 if width is above 1400px
            } else {
                setBackgroundImage(img2); // Set to img2 if width is 1400px or below
            }
        };

        handleResize(); // Set initial background image
        window.addEventListener('resize', handleResize); // Update on resize

        return () => {
            window.removeEventListener('resize', handleResize); // Cleanup listener
        };
    }, []);

    return (
        <div className='mt-[20px] px-5 '>
            {/* <div className='flex justify-center relative max-w-[1849px] mx-auto min-h-[300px]' >
                <Image src={bannerbg} alt="banner background"></Image>
                <div className='absolute flex flex-col dmSerif bottom-0  left-0 max-w-[42.78%]'>
                    <Image src={img2} alt='frame '></Image>
                    <div className=' flex   lg:flex-row flex-col lg:gap-4 gap-2 inter xl:text-lg text-base lg:w-full w-[50%]'>
                        <Link href="/signup" className='px-[16px] py-2 bg-[#004D49] rounded-[100px] font-medium text-white text-center'>
                            Get Started Now
                        </Link>
                        <Link href="/login" className='px-[16px] py-2 border border-[#004D49] text-[#004D49] rounded-[100px] font-medium text-center'>
                            Join as a Coach
                        </Link>
                    </div>
                </div>

            </div> */}

            <div className={`max-w-[1849px] mx-auto 2xl:h-[1023px] xl:h-[800px] lg:h-[700px] md:h-[650px] h-[476px] rounded-[12px]`}
                style={{
                    backgroundImage: `url(${backgroundImage.src})`, // Use the selected background image
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    width: '100%',
                    position: 'relative'
                }}
            >
                {/* <Image src={banner} alt='banner' /> */}
                <div className=' w-full  flex flex-col justify-end items-start  h-full md:px-0 '>
                    <div className=" text-threexl-custom xl:text-[clamp(36px,3.8vw,55px)] 2xl:text-[clamp(36px,3.8vw,65px)] text-white text-[clamp(12px,5vw,42px)] xl:bg-none bg-[rgba(255, 255, 255, 0.10)] backdrop-blur-sm xl:backdrop-blur-none
                     xl:rounded-0 rounded-[21px] p-4 xl:pb-0 xl:pl-0 leading-[120%] dmSerif   text-white  xl:text-[#004D49] max-w-[1039px] text-start ">
                        <span className="inline-block xl:pt-4 pr-4">Find Your Perfect Coach</span>
                        <br />
                        <span className=" inline-block rounded-r-[20px] pr-6 mb-[-10px]">for Life, Wellness &</span>
                        <br />
                        <span className=" items-center flex ">
                            <span className="inline-block mr-2">Nutrition</span>
                            <span className="flex justify-center items-center bg-white rounded-full p-[10px]" style={{ backgroundColor: 'rgba(255, 255, 255, 0.70)' }}>
                                <Image className="ml" src={elipsis1} alt='banner' />
                                <Image src={elipsis2} className="ml-[-26px]" alt='banner' />
                                <Image src={elipsis3} className="ml-[-26px]" alt='banner' />
                                <Image src={elipsis4} className="ml-[-26px]" alt='banner' />
                                <div className="rounded-full h-[48.36px] flex justify-center items-center ml-[-26px] w-[48.36px]  bg-[#004D49]">
                                    <FaPlus className="text-white text-2xl" />
                                </div>
                            </span>
                        </span>
                        <div className='text-white max-w-[408px] pb-4 xl:pb-0 2xl:mb-[20px] xl:mb-3 rounded-2xl  flex pt-8   lg:gap-4 gap-2 inter  text-base md:w-full text-center '>
                            <Link href="/login" className=''>
                               <span className='2xl:text-lg px-6 py-3 hover:bg-[#004D49] border hover:text-white xl:text-[#004D49] xl:border-[#004D49] text-white border-white rounded-[100px] font-medium'>
                               Get Started Now
                               </span>
                            </Link>
                            <Link href="/login" >
                                <span className='2xl:text-lg px-6 py-3 hover:bg-[#004D49] border hover:text-white xl:text-[#004D49] xl:border-[#004D49] text-white border-white rounded-[100px] font-medium'>
                                Join as a Coach
                                </span>
                            </Link>
                        </div>
                    </div>
                        <div className='absolute md:p-[20px] hidden lg:block p-2 lg:p-[30px] xl:w-[30%] w-[40%]  inter xl:text-2xl lg:text-xl md:text-base text-[12px] leading-[160%] text-white rounded-[21px] bottom-[46px] lg:right-[56px] right-[10px] transParent-bg' >
                            <p>
                                Empowering your journey with expert coaching services tailored to your personal goals. Whether you are looking to improve your health, navigate a life transition, or find balance in your life, we&apos;ve got you covered
                            </p>
                        </div>

                    {/* <h1 className='text-white lg:text-[72px] md:text-[52px] text-2xl leading-[120%] dmSerif text-center max-w-[1039px]'>title</h1>
                    <p className='text-white mt-4 lg:text-2xl md:text-lg text-sm leading-[160%] max-w-[909px] text-center'>description</p>

                    <div className="flex md:gap-6 gap-3 lg:mt-8 mt-5">
                        <button>
                            <Link href="" className='md:px-[28px] px-4 md:py-3 py-2 border hover:border-[#004D49] border-white [#004D49] hover:bg-[#004D49] md:text-base text-sm hover:text-white text-white rounded-[100px] font-medium'>
                                button1Text
                            </Link>
                        </button>
                        <button>
                            <Link href="" className='md:px-[28px] px-4 md:py-3 py-2 border border-white hover:bg-[#004D49] hover:border-[#004D49] md:text-base text-sm hover:text-white  text-white rounded-[100px] font-medium'>
                                button2Text
                            </Link>
                        </button>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default Banner;
