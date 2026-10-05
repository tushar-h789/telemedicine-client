"use client"

import React, {  useState } from 'react';

import bannerImage from "@/public/blogsBanner.png";

// import blogApi from '@/src/redux/features/blogs/blogApi';
import ShareBanner from '../../about-us/_banner/ShareBanner';
import ReuseableBlogCard from '../../_components/_home/expert-coach/reuseable-blog-card';




const BlogsComponent = ({blogData}) => {


    // const { data: blogData } = blogApi.useBlogGetQuery(undefined)
    // console.log(blogData)

    const [visiblePosts, setVisiblePosts] = useState(9); // Default number of visible posts

    const handleShowMore = () => {
        setVisiblePosts(blogData?.length); // Show all posts when "Show More" is clicked
    };

    const handleShowLess = () => {
        setVisiblePosts(9); // Show only the first 9 posts when "Show Less" is clicked
    };



    return (
        <div>
            <ShareBanner
                bannerImage={bannerImage.src}
                title="Insights from Expert Coaches"
                description="Discover expert tips, inspiring stories, and everyday rituals to boost your mind, body, and soul."
            />
            <div className='lg:mt-16 md:mt-12 mt-10 max-w-[1200px] mx-auto px-5 2xl:px-0'>
                <div className='mb-12 flex justify-center gap-6'>
                    <button className='px-7 py-2 rounded-[6px] text-[#004D49] border-[#004D49] cursor-pointer hover:bg-[#004d49a2] hover:text-white hover:border-transparent focus:bg-[#004D49] focus:text-white leading-[180%] font-medium text-lg  border '>All Article post</button>
                    <button className='px-7 py-2 rounded-[6px] text-[#004D49] border-[#004D49] cursor-pointer hover:bg-[#004d49a2] hover:text-white hover:border-transparent focus:bg-[#004D49] focus:text-white leading-[180%] font-medium text-lg  border '>Recent Post</button>
                    <button className='px-7 py-2 rounded-[6px] text-[#004D49] border-[#004D49] cursor-pointer hover:bg-[#004d49a2] hover:text-white hover:border-transparent focus:bg-[#004D49] focus:text-white leading-[180%] font-medium text-lg  border '>Popular</button>

                </div>
                {blogData?.length < 1 && (
                    <div className='text-center w-full '>No Blog Is Available</div>
                )}
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 ">
                    {blogData?.slice(0, visiblePosts)?.map((blog, index) => (
                        <ReuseableBlogCard
                            key={index}
                            {...blog}
                        />
                    ))}
                </div>


                <div className="text-center mt-10">
                    {/* Show "See More" button if there are more than 9 posts */}
                    {blogData?.length > 9 && visiblePosts < blogData?.length && (
                        <button
                            onClick={handleShowMore}
                            className="px-[28px] cursor-pointer py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
                        >
                            See More
                        </button>
                    )}

                    {/* Show "See Less" button if all posts are visible */}
                    {visiblePosts > 9 && (
                        <button
                            onClick={handleShowLess}
                            className="px-[28px] cursor-pointer py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
                        >
                            See Less
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BlogsComponent;