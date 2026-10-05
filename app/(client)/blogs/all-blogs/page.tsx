"use client"

import React from 'react';
import BlogsComponent from '../_component/blog-component-design';
import blogApi from '@/src/redux/features/blogs/blogApi';

const AllBlogsPage = () => {

    const { data: blogData } = blogApi.useBlogGetQuery(undefined)

    return (
        <div>
            <BlogsComponent blogData = {blogData} />
        </div>
    );
};

export default AllBlogsPage;