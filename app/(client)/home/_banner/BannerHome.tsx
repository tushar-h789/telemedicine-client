import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import elipsis1 from "@/public/home/Ellipse 1.png"
import elipsis2 from "@/public/home/Ellipse 2.png"
import elipsis3 from "@/public/home/Ellipse 3.png"
import elipsis4 from "@/public/home/Ellipse 4.png"
import { FaPlus } from "react-icons/fa6";

interface SectionProps {
    title: string;
    description: string;
    button1Text: string;
    button2Text: string;
    imageUrl: StaticImageData;
}

const BannerHome: React.FC<SectionProps> = ({
    title,
    description,
    button1Text,
    button2Text,
    imageUrl,
}) => {
    return (
        <div className='mt-[20px] px-5 2xl:px-0'>
            <div className='max-w-[1849px] mx-auto lg:h-[788px] md:h-[450px] h-[400px]  rounded-[12px]'
                style={{
                    background: `linear-gradient(180deg, rgba(0, 0, 0, 0.00) 35.08%, rgba(0, 0, 0, 0.50) 77.71%), url(${imageUrl.src})`,
                    backgroundColor: 'lightgray',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    // height: '476px',
                    width: '100%',
                    position: 'relative'
                }}
            >
                {/* <Image src={banner} alt='banner' /> */}
                <div className=' w-full  flex flex-col justify-center items-center h-full px-2 md:px-0 '>
                    <div className="flex justify-center items-center bg-white rounded-full p-[10px] mb-4"  style={{ backgroundColor: 'rgba(255, 255, 255, 0.70)' }}>
                        <Image className="-ml" src={elipsis1} alt='banner' />
                        <Image src={elipsis2} className="ml-[-26px]" alt='banner' />
                        <Image src={elipsis3} className="ml-[-26px]" alt='banner' />
                        <Image src={elipsis4} className="ml-[-26px]" alt='banner' />
                        <div className="rounded-full h-[48.36px] flex justify-center items-center ml-[-26px] w-[48.36px]  bg-[#004D49]">
                            <FaPlus className="text-white text-2xl" />
                        </div>
                    </div>
                    <h1 className='text-white lg:text-[72px] md:text-[52px] text-2xl leading-[120%] dmSerif text-center max-w-[1039px]'>{title}</h1>
                    <p className='text-white mt-4 lg:text-2xl md:text-lg text-sm leading-[160%] max-w-[909px] text-center'>{description}</p>

                    <div className="flex md:gap-6 gap-3 lg:mt-8 mt-5">
                        <button>
                            <Link href="" className='md:px-[28px] px-4 md:py-3 py-2 border hover:border-[#004D49] border-white [#004D49] hover:bg-[#004D49] md:text-base text-sm hover:text-white text-white rounded-[100px] font-medium'>
                                {button1Text}
                            </Link>
                        </button>
                        <button>
                            <Link href="" className='md:px-[28px] px-4 md:py-3 py-2 border border-white hover:bg-[#004D49] hover:border-[#004D49] md:text-base text-sm hover:text-white  text-white rounded-[100px] font-medium'>
                                {button2Text}
                            </Link>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BannerHome;
