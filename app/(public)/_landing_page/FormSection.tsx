"use client"

import authApi from '@/src/redux/features/auth/authApi';
import { useState, ChangeEvent, FormEvent } from 'react';
import { toast, Toaster } from 'sonner';

export default function FormContact({bgColor}:{bgColor:boolean}) {

    const [sendMessage] = authApi.useSendMessageMutation()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formData);
        // Reset form or show success message
        try {
            const response = await sendMessage(formData).unwrap();

            if (response.success) {
              toast.success(response.message);
              setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  message: ''
              })
            } else {
              toast.error(response.message);
            }
          } catch (err) {
            console.error("Error:", err);
            toast.error("Something went wrong");
          }
        
    };

    return (

            <div className={`relative overflow-hidden px-5 2xl:px-0 lg:py-[120px] py-[60px] md:py-[100px] ${bgColor ? 'bg-[#E6EDED]' : 'bg-white'}`}>
            {/* Decorative elements */}
            <div className="max-w-[1320px]  mx-auto">
                <div className="flex flex-col md:flex-row lg:gap-[116px] md:gap-[30px] gap-[30px] ">
                    {/* Left Section */}
                    <div className=" md:w-1/2 flex flex-col justify-center md:max-w-[564px]">
                        <h1 className="lg:text-[48px] md:text-[36px] mb-4 text-[32px] dmSerif text-[#004D49] leading-[120%]">Get in Touch with Us</h1>
                        <p className=" inter lg:text-2xl text-[#58545E] text-lg font-normal leading-[160%]">
                            Whether you have questions, need support, or want to learn more about our platform, we&apos;re here to assist you every step of the way. Reach out to us today!
                        </p>
                    </div>

                    {/* Right Section */}
                    <div className=" relative bg-white md:w-1/2 rounded-[24px] ">
                        <div className=" bg-white w-full lg:p-[50px] md:p-[30px] p-4 relative z-50  rounded-[24px] ">
                            <h2 className="lg:text-[48px] md:text-[36px] mb-8 text-[32px] dmSerif text-[#004D49] leading-[120%]">Need help</h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full pl-[30px] inter md:pr-5 md:py-5 pr-3 py-4 placeholder:leading-[100%] placeholder:text-[16px] border text-[16px]  leading-[100%] border-[#D2D2D5] rounded-[61px] focus:outline-none focus:ring-1 focus:ring-[#004D49] max-h-[56px]"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full pl-[30px] md:pr-5 md:py-5 pr-3 py-4 border  text-[16px] inter font-normal leading-[100%] border-[#D2D2D5] rounded-[55px] focus:outline-none focus:ring-1 focus:ring-[#004D49] max-h-[56px]"
                                        required
                                    />
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full pl-[30px] md:pr-5 md:py-5 pr-3 py-4 border  text-[16px] inter font-normal leading-[100%] border-[#D2D2D5] rounded-[55px] focus:outline-none focus:ring-1 focus:ring-[#004D49] max-h-[56px]"
                                    />
                                </div>

                                <textarea
                                    name="message"
                                    placeholder="Send us a message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full pl-[30px] pt-5  overflow-hidden pb-[80px] border border-[#D2D2D5] rounded-[16px] resize-none focus:outline-none focus:ring-1 focus:ring-[#004D49] max-h-[116px]"
                                    required
                                ></textarea>

                                <button
                                    type="submit"
                                    className="w-full mb-3.5 bg-[#FFF] rounded-[53px] border border-[#004D49] inter py-2  transition"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                        <div className="absolute  transform rotate-[7deg] top-0 left-0 w-full h-full bg-[#548885] rounded-[24px] z-10"></div>
                        <div className="absolute transform rotate-[14deg] top-0 right-0 w-full h-full bg-[#548885] opacity-[.13] rounded-[24px] z-20"></div>
                    </div>
                </div>
            </div>
            <Toaster position='top-right' richColors/>
        </div>
    );
}