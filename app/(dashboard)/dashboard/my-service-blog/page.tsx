"use client"

import ReuseableBlogCard from '@/app/(client)/_components/_home/expert-coach/reuseable-blog-card';
import ServiceCard from '@/app/(client)/profile-details/_components/ServiceCard';
import { useGetCoachDetailsQuery } from '@/src/redux/api/allCoachApi';
import authApi from '@/src/redux/features/auth/authApi';
import blogApi from '@/src/redux/features/blogs/blogApi';
import { useState } from 'react';
// Update with correct import path



const MyServiceBlogPage = () => {
    const { data: userData } = authApi.useMeQuery(undefined);
    const id = userData?.data?.id;
  
    const { data: coachDetails } = useGetCoachDetailsQuery(id);
    const { data: blogData } = blogApi.useSinglecoachBlogGetQuery(id);
  
    const services = coachDetails?.data || [];
    const blogs = blogData || [];
    

    const defaultNumber = 9;
  
    // State for visible items
    const [visibleServices, setVisibleServices] = useState(defaultNumber);
    const [visibleBlogs, setVisibleBlogs] = useState(defaultNumber);
  
    // Service handlers
    const handleShowMoreServices = () => {
      setVisibleServices(services.length);
    };
  
    const handleShowLessServices = () => {
      setVisibleServices(defaultNumber);
    };
  
    // Blog handlers
    const handleShowMoreBlogs = () => {
      setVisibleBlogs(blogs.length);
    };
  
    const handleShowLessBlogs = () => {
      setVisibleBlogs(defaultNumber);
    };
  
    return (
      <div>
        {/* Services Section */}
        <div className="mb-6 md:mb-8">
          <h2 className="dmSerif text-2xl leading-[120%] text-[#004D49]">Active Service</h2>
        </div>
        
        {services.length === 0 ? (
          <div className="text-center w-full">No Services Available</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, visibleServices).map((service) => (
                <ServiceCard key={service.id} coach={service} />
              ))}
            </div>
            
            <div className="text-center xl:mt-[70px] lg:mt-[60px] md:mt-[50px] mt-10">
              {/* Show "See More" button if there are more than defaultNumber services */}
              {services.length > defaultNumber && visibleServices < services.length && (
                <button
                  onClick={handleShowMoreServices}
                  className="px-[28px] cursor-pointer py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
                >
                  See More
                </button>
              )}
  
              {/* Show "See Less" button if all services are visible */}
              {visibleServices > defaultNumber && (
                <button
                  onClick={handleShowLessServices}
                  className="px-[28px] cursor-pointer py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
                >
                  See Less
                </button>
              )}
            </div>
          </>
        )}
  
        {/* Blogs Section */}
        <div className="mt-8 mb-6 md:mb-8">
          <h2 className="dmSerif text-2xl leading-[120%] text-[#004D4defaultNumber]">Active Blog</h2>
        </div>
        
        {blogs.length === 0 ? (
          <div className="text-center w-full">No Blog Is Available</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.slice(0, visibleBlogs).map((blog, index) => (
                <ReuseableBlogCard key={index} {...blog} />
              ))}
            </div>
            
            <div className="text-center mt-10">
              {/* Show "See More" button if there are more than defaultNumber blogs */}
              {blogs.length > defaultNumber && visibleBlogs < blogs.length && (
                <button
                  onClick={handleShowMoreBlogs}
                  className="px-[28px] cursor-pointer py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
                >
                  See More
                </button>
              )}
  
              {/* Show "See Less" button if all blogs are visible */}
              {visibleBlogs > defaultNumber && (
                <button
                  onClick={handleShowLessBlogs}
                  className="px-[28px] cursor-pointer py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
                >
                  See Less
                </button>
              )}
            </div>
          </>
        )}
      </div>
    );
  };
  
  export default MyServiceBlogPage;