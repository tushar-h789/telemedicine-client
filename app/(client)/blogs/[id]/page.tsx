"use client"

import ShareBanner from '@/app/(client)/about-us/_banner/ShareBanner';
import blogApi from '@/src/redux/features/blogs/blogApi';
import { useParams,} from 'next/navigation';
import React from 'react';
import bannerImage from "@/public/blogsBanner.png";
import {  FaLinkedin, FaFacebook } from "react-icons/fa";
import Image from 'next/image';

import parse from 'html-react-parser';
import DOMPurify from 'dompurify';

const BlogDetails = () => {


    const paramsId = useParams()
    const id = paramsId.id
    const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

    const { data: selectedBlog, isLoading } = blogApi.useSingleBlogGetQuery(id);
    console.log(selectedBlog)

    window.scrollTo({
        top: 0,
        behavior: 'smooth', // smooth scroll animation
    });


    if (isLoading) return <div className="text-center mt-10">Loading...</div>;
    if (!selectedBlog) return <div className="text-center mt-10">No blog found</div>;

    const rawHtml = selectedBlog?.content || '';
    const sanitizedHtml = DOMPurify.sanitize(rawHtml);
    console.log(rawHtml)
    // fix escaped double quotes in class names

    return (
        <div>
            <ShareBanner
                bannerImage={bannerImage.src}
                title="Blog details"
                description="Simple yet powerful habits to help you feel more grounded, focused, and refreshed every single day."
            />
            <div className="max-w-[1200px] mx-auto px-4 py-12">
                {/* Title */}
                <h1 className="lg:text-[44px] md:text-[32px] text-[28px] font-bold text-[#212529] leading-[125%]">{selectedBlog.title}</h1>

                <div className='flex items-center justify-between mt-8 '>
                    {/* Date & Read Time */}
                    <div className="text-[#808080] text-base ">
                        Published On: {new Date(selectedBlog.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}{" "}
                        • {selectedBlog.readingTime} read
                    </div>

                    {/* Share Icons */}
                    <div className="flex justify-end items-center  gap-2">
                        <span className="text-base font-medium text-[#222831]">Share with a friend</span>
                        <a href="https://www.facebook.com/" target='_blank'>
                            <button className=" w-[44px] h-[44px] flex items-center justify-center bg-[#004D49] text-white rounded-[6px] cursor-pointer" >
                                <FaFacebook size={20} />
                            </button>
                        </a>
                        <a href="https://www.linkedin.com/" target='_blank'>
                            <button className=" w-[44px] h-[44px] flex items-center justify-center bg-[#004D49] text-white rounded-[6px] cursor-pointer" >
                                <FaLinkedin size={20} />
                            </button>
                        </a>
                    </div>
                </div>

                {/* Blog Image */}
                <div className='mt-10'>
                    {selectedBlog.blog_documents?.[0]?.file_path && (
                        <Image
                            src={`${imageUrl}/storage/documents/${selectedBlog?.blog_documents[0]?.file_path}`}
                            alt={selectedBlog.title}
                            width={0}
                            height={0}
                            className="w-full lg:h-[476px] h-[300px] rounded-[12px] object-cover "
                        />
                    )}
                </div>

                {/* Content */}
                <div className="mt-10  leading-relaxed">
                    <div className="blog-content">{parse(sanitizedHtml)}</div>
                    {/* <section>
                        <h2 className="font-medium lg:text-[28px] md:text-2xl text-lg lg:mb-6 md:mb-4 mb-3 text-[#222831]">Introduction</h2>
                        <p className='text-[#4E535A] md:text-lg text-base leading-[150%] '>{selectedBlog.description}</p>
                    </section>

                    <section>
                        <h2 className="font-semibold text-lg mb-1">Start With Deep Breathing</h2>
                        <p>
                            Before touching your phone, sit up and breathe in deeply for 4 seconds, hold for 4, and breathe out for 6.
                            Repeat 5 times.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold text-lg mb-1">Drink Warm Water With Lemon</h2>
                        <p>
                            A glass of warm water with lemon helps jumpstart digestion and flush toxins—simple yet powerful.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold text-lg mb-1">Journal for Gratitude</h2>
                        <p>
                            Write down three things you’re grateful for. It could be your health, a person, or something simple like
                            fresh air.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold text-lg mb-1">Do Gentle Movement</h2>
                        <p>
                            Stretch, walk, or try 5 minutes of yoga. Physical motion wakes up your body and aligns your energy.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold text-lg mb-1">Conclusion</h2>
                        <p>
                            These 5 habits take under 20 minutes, but they can transform how you experience your day. Start small—choose
                            one to practice tomorrow morning.
                        </p>
                    </section> */}

                    {/* <section
                        className="mt-6"
                        dangerouslySetInnerHTML={{ __html: rawHtml }}
                    /> */}
                </div>
            </div>
        </div>
    );
};

export default BlogDetails;