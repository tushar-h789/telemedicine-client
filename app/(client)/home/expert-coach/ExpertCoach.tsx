import React from 'react';
import Image, { StaticImageData } from 'next/image';
import coach1 from '@/public/home/expert1.png'
import coach2 from '@/public/home/expert2.png'
import coach3 from '@/public/home/expert3.png'
import avatar from '@/public/home/Avatar.png'
import Link from 'next/link';

interface BlogPost {
    title: string;
    description: string;
    author: string;
    authorRole: string;
    imageUrl: StaticImageData;
    readTime: string;
    date: string;
}


const BlogCard = ({ title, description, author, authorRole, imageUrl, readTime, date }: BlogPost) => {
    return (
        <div className="bg-white inter rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-[291px] w-full">
                <Image
                    src={imageUrl}
                    alt={title}
                    layout="fill"
                    //   objectFit="cover"  
                    className="w-full h-full "
                />
            </div>
            <div className="flex flex-col px-4 py-4 pb-5">
                <div className="flex items-center text-gray-500 text-sm mb-[10px] gap-2">
                    {/* <Clock size={16} className="mr-2" /> */}
                    <span className='text-[#06000F] inter text-[12px] px-4 py-[5px] border border-[#004D49] bg-[#E6EDED] rounded-[100px] font-medium leading-[132%]'>{readTime} read </span>
                    <span className='text-[#EB3D4D] inter text-[12px] rounded-[100px] px-4 py-[5px] bg-[rgba(235,61,77,0.1)] font-medium border border-[#EB3D4D] leading-[132%]'>{date}</span>
                </div>
                <h5 className="text-2xl font-semibold text-[#06000F] leading-[160%] mb-2 ">{title}</h5>
                <p className="text-[#58545E] text-base font-normal leading-[180%] mb-5">{description}</p>
                <div className="flex items-center ">
                    <Image
                        src={avatar}
                        alt={author}
                        width={55}
                        height={55}
                        className="rounded-full mr-3"
                    />
                    <div>
                        <p className="font-medium text-[#242A33] md:text-lg text-base leading-[180%] ">{author}</p>
                        <p className="text-[#58545E]  text-sm leading-[160%] ">{authorRole}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ExpertCoachesPage = () => {
    const blogPosts = [
        {
            title: "How They Can Transform Your Journey",
            description: "Explore how life coaches help clients navigate transitions, overcome challenges, and unlock their full potential.",
            author: "Bessie Cooper",
            authorRole: "Life Coach",
            imageUrl: coach1,
            readTime: "5 mins",
            date: "Jan 06, 2024"
        },
        {
            title: "10 Small Changes for Big Nutrition...",
            description: "Learn simple, effective ways to improve your diet and achieve your health goals.",
            author: "Bessie Cooper",
            authorRole: "Nutrition Coach",
            imageUrl: coach2,
            readTime: "5 mins",
            date: "Jan 06, 2024"
        },
        {
            title: "Building a Path to Financial Freedom",
            description: "Explore how life coaches help clients navigate transitions, overcome challenges, and unlock their full potential.",
            author: "Bessie Cooper",
            authorRole: "Financial Coach",
            imageUrl: coach3,
            readTime: "5 mins",
            date: "Jan 06, 2024"
        }
    ];

    return (
        <div className='bg-[#E6EDED]'>
            <div className="max-w-[1536px] mx-auto px-5 2xl:px-0 lg:py-[80px] md:py-[60px] py-[40px]">
                <div className="text-center lg:mb-12 md:mb-10 mb-8">
                    <h1 className=" text-[#1D1F2C] lg:text-[48px]  md:text-[36px] text-[32px] mb-4 dmSerif leading-[120%]">
                        Insights from Expert Coaches
                    </h1>
                    <p className="text-[#4A4C56] max-w-[608px] mx-auto text-lg font-normal leading-[180%]">
                        Discover actionable advice, inspiring stories, and expert tips to guide your journey toward growth and success.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 ">
                    {blogPosts.map((post, index) => (
                        <BlogCard
                            key={index}
                            {...post}
                        />
                    ))}
                </div>

                <div className="text-center mt-10">
                    <button>
                        <Link href="/sign-up" className='px-[28px] py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium'>
                            See All Blog 
                        </Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExpertCoachesPage;