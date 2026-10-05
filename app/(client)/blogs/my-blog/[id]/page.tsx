"use client"

import React from 'react';

import blogApi from '@/src/redux/features/blogs/blogApi';
import { useParams } from 'next/navigation';
import BlogsComponent from '../../_component/blog-component-design';

const MyblogPage = () => {


    const { id } = useParams()
    const { data: blogData, isLoading } = blogApi.useSinglecoachBlogGetQuery(id)



    return (
        <div>
            {isLoading ? (
                <div>Loading....</div>
            ) : (
                <BlogsComponent blogData={blogData} />
            )}
        </div>
    );
};

export default MyblogPage;