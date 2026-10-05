import React from 'react';

import Link from 'next/link';
import ReuseableBlogCard from './reuseable-blog-card';
import blogApi from '@/src/redux/features/blogs/blogApi';

interface BlogPost {
    title: string;
    description: string;
    author: string;
    category: string;
    blog_documents: Array<{ file_path: string }>;
    readingTime: string;
    createdAt: string;
    id: string;
    user: { name: string, avatar: string };
}

const ExpertCoachesPage = () => {

    const { data: blogData } = blogApi.useBlogGetQuery(undefined)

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
                    {blogData?.slice(0,3).map((post:BlogPost, index:number) => (
                        <ReuseableBlogCard
                            key={index}
                            {...post}
                        />
                    ))}
                </div>

                <div className="text-center mt-10">
                    <button>
                        <Link href="/blogs/all-blogs" className='px-[28px] py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium'>
                            See All Blog
                        </Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExpertCoachesPage;