"use client";

import { useState, } from "react";
import {  Star } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
// import { useSearchParams } from "next/navigation";

import { toast, Toaster } from "sonner";
import reviewApi from "@/src/redux/features/review/reviewApi";


export default function ReviewPage() {
    const [ratings, setRatings] = useState<number>(0);
    const [tagValue, setTagValue] = useState("")
    const [message, setMessage] = useState("")
    // const searchParams = useSearchParams();

    const [reviewCreate] = reviewApi.useReviewCreateMutation()


    // const title = searchParams.get("title") || "Mindfulness Meditation";
    // const duration = searchParams.get("duration") || "60 Minutes";
    // const reviewRating = searchParams.get("rating") || "4.9 Rating";
    // const description = searchParams.get("description") || "Guided meditation and breathing exercises to calm the mind and bring mental clarity and peace.";
    // const image = searchParams.get("image") || "https://images.pexels.com/photos/7593988/pexels-photo-7593988.jpeg?auto=compress&cs=tinysrgb&w=120";



    const formSubmit = async (e) => {
        e.preventDefault();



        const formData = new FormData(e.currentTarget);



        // for (const [key, value] of formData.entries()) {
        //     console.log(`${key}: ${value}`);
        // }

        console.log(ratings)

        const tagsArray = tagValue.split(/[\s,]+/).filter(tag => tag.trim() !== '');
    
        // Add each tag to the formData
        // tagsArray.forEach((tag, index) => {
        //     formData.append(`tags[${index}]`, tag);
        // });

        const reviewData = {
            review:message,
            rating:ratings,
            tags:tagsArray,
            // appointment_id: i  //eikhane kichu ekta dewa lagbe either it will not work
        }

        try {
            formData.append("review", message)
            // formData.append("rating", ratings)

         

            const response = await reviewCreate(reviewData).unwrap()

            if (response) {
                toast.success("Review Submit successfull");
            } else {
                toast.error("Something Is Wrong");
            }
        }catch (err) {
                    console.error("Error:", err);
                    toast.error("Something went wrong");
                } finally {
                    setRatings(0)
                    setTagValue("")
                    setMessage("")
  
                    // router.push("/blogs/all-blogs")
                }
    }

    return (
        <main className="2xl:px-0 px-5 ">
            <div className="lg:p-10 p-5 max-w-[1200px] bg-[#E6EDED] mx-auto lg:mt-[100px] md:mt-[80px] mt-[60px] rounded-[16px] ">
                <Card className="p-0 border-0 shadow-none gap-0" >
                    <div className="flex items-center gap-4 mb-6 bg-white rounded-[8px] border border-[#0000000D] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.05)]  p-5 ">
                        {/* <div className='max-w-[127px] w-full'>
                            <Image
                                src={image}
                                width={100}
                                height={100}
                                alt="Session"
                                className="w-full h-full rounded-[5px] object-cover"
                            />
                        </div>
                        <div>
                            <div className='flex items-center gap-2'>
                                <Clock className="w-[16px] h-[16px]" />
                                <span className='md:text-lg text-base leading-[180%] text-[#1A1816]'>{duration}</span>
                                <span> <StarIcon /> </span>
                                <span className='md:text-lg text-base leading-[180%] text-[#1A1816]'>{reviewRating}</span>
                            </div>
                            <div className=''>
                                <div className="lg:text-[28px] text-2xl my-3 font-medium leading-[100%] text-[#1A1816]">{title}</div>
                                <div className=''>
                                    <p className="text-base leading-[180%] text-[#5E5E5E]  overflow-hidden text-ellipsis">{description}</p>
                                </div>
                            </div>
                        </div> */}
                    </div>

                    <div className=" ">
                        <div className="flex flex-col  md:flex-row md:gap-15 gap-6 justify-between items-center bg-white lg:px-[50px] px-6 lg:py-[45px] py-6 border border-[#E9E9EA] rounded-[16px]">
                            <div className="md:w-[17%] w-full">
                                <div className="lg:text-[48px] md:text-[40px] text-[32px] font-bold mb-4 text-[#1D1F2C]">4.9</div>
                                <div className="flex gap-[7px]">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className="md:w-7 md:h-7 w-6 h-6 text-yellow-400 fill-yellow-400"
                                        />
                                    ))}
                                </div>
                                <p className="lg:text-2xl  w-[13ch] text-lg text-[#4A4C56] mt-4">All Rating (46+)</p>
                            </div>

                            <div className="space-y-4 lg:w-[70%] w-full">
                                <div className="w-full">
                                    {[5, 4, 3, 2, 1].map((num) => (
                                        <div key={num} className="flex items-center  mb-4 last:mb-0">
                                            <span className="text-[#1D1F2C] w-[13px] text-xl mr-[2px] font-medium leading-[100%]">{num}</span>
                                            <StarIcon />
                                            <div className="flex-1 h-[10px] ml-[10px] bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-yellow-400"
                                                    style={{
                                                        width:
                                                            num === 5
                                                                ? "80%"
                                                                : num === 4
                                                                    ? "60%"
                                                                    : num === 3
                                                                        ? "30%"
                                                                        : num === 2
                                                                            ? "20%"
                                                                            : "10%",
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <form onSubmit={formSubmit} className="bg-white border-[#E9E9EA] rounded-[16px] mt-6">
                            <div className="lg:p-[50px] px-6 py-6">
                                <h3 className="md:text-[32px] text-2xl leading-[100%] text-[#1D1F2C] dmSerif mb-4">Rate Your Experience</h3>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`lg:w-8 lg:h-8 w-6 h-6 cursor-pointer ${ratings >= star ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                                }`}
                                            onClick={() => setRatings(star)}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="w-full h-[1px] bg-[#E9E9EA]"></div>
                            <div className="mt-10 p-[50px] px-6 py-6 pt-0">
                                <div >
                                    <label className="block mb-4 text-[#1D1F2C] text-lg font-semibold leading-[100%]">Select Tags *</label>
                                    <Input
                                        placeholder="Supportive"
                                        name="tagValue"
                                        value={tagValue}
                                        onChange={(e) => setTagValue(e.target.value)}
                                        className="bg-[#E6EDED] border-gray-200 focus-visible:ring-0 "
                                    />
                                </div>

                                <div className="mt-10">
                                    <label className="block mb-4 text-[#1D1F2C] text-lg font-semibold leading-[100%]">Write a Review *</label>
                                    <Textarea
                                        placeholder="Message"
                                        // cols={140}
                                        name="reviewMessage"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="bg-[#E6EDED] md:pt-4 pt-2 md:pl-5 pl-3 border-gray-200  focus-visible:ring-0"
                                    />
                                </div>

                                <div className="flex gap-4 mt-6">
                                    <div className="flex gap-4 w-full justify-end lg:mt-8 mt-5">
                                        <button type="submit">
                                            <span className='md:px-[28px] px-4 md:py-3 py-2 border hover:border-[#004D49] border-[#004D49] [#004D49] hover:bg-[#004D49] md:text-base text-sm hover:text-white text-[#004D49] rounded-[100px] font-medium'>
                                                Submit Review
                                            </span>
                                        </button>
                                        <button>
                                            <span className='md:px-[28px] px-4 md:py-3 py-2 border border-[#004D49] hover:bg-[#004D49] hover:border-[#004D49] md:text-base text-sm hover:text-white  text-[#004D49] rounded-[100px] font-medium'>
                                                Cancel
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </Card>
            </div>
            <Toaster position="top-right" richColors />
        </main>

    );
}


function StarIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
            <path d="M12.9646 5.09234L14.9066 9.00934C15.0526 9.30434 15.3346 9.50836 15.6616 9.55536L20.1445 10.2033C20.9665 10.3223 21.2945 11.3303 20.6995 11.9083L17.4586 15.0533C17.2216 15.2833 17.1135 15.6143 17.1695 15.9393L17.9105 20.2433C18.0605 21.1163 17.1435 21.7823 16.3575 21.3713L12.4696 19.3364C12.1776 19.1834 11.8295 19.1834 11.5385 19.3364L7.65352 21.3693C6.86652 21.7813 5.94649 21.1143 6.09749 20.2393L6.83858 15.9393C6.89458 15.6143 6.78652 15.2833 6.54952 15.0533L3.30855 11.9083C2.71255 11.3303 3.04048 10.3223 3.86348 10.2033L8.34652 9.55536C8.67252 9.50836 8.95452 9.30434 9.10152 9.00934L11.0435 5.09234C11.4345 4.29734 12.5706 4.29734 12.9646 5.09234Z" fill="#F9C80E" />
        </svg>
    )
}