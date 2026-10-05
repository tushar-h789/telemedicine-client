"use client"

import Image from "next/image";
import React, { useState } from "react";
import { TfiArrowCircleDown } from "react-icons/tfi";
import { TfiArrowCircleUp } from "react-icons/tfi";
import faqimg from "@/public/landing-page/faq/image (4).png"

// Define the FAQ item type
interface FAQItem {
  question: string;
  answer: string;
}


const FAQAccordion = ({ faqs}: { faqs: FAQItem[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container mx-auto px-5 2xl:px-0 lg:py-[120px] py-[60px] md:py-[100px]">
      <div className="text-center lg:mb-12 mb-6">
        <h2 className="dmSerif text-[#004D49] lg:text-[48px] md:text-[36px] text-[32px]  leading-[120%]">Frequent Asked Questions</h2>
        <p className="text-[#4A4C56] inter leading-[180%] md:text-lg text-base mt-4 max-w-[608px] mx-auto">
          Get answers to common questions about joining, managing your profile, and making the most of our coaching platform.
        </p>
      </div>
      <div className="flex justify-between w-full lg:gap-12 md:gap-8 gap-6">
        <div className="lg:w-[56.83%] w-full">

          <div className=" space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} onClick={() => handleToggle(index)} className={`border-[.5px] cursor-pointer border-[#E9E9EA] bg-[#E6EDED] rounded-[8px] py-6 px-4 ${openIndex === index ? "bg-[#E6EDED] text-[#004D49]" : "bg-white text-[#58545E]"}`}>
                <button
                  
                  className="w-full text-left  flex justify-between items-center cursor-pointer "
                >
                  <span className=" inter leading-[160%] xl:text-2xl md:text-lg text-base">{faq.question}</span>
                  <span>{openIndex === index ? <TfiArrowCircleUp className={`bg-[#004D49]  text-white  rounded-full  text-[30px] ` } />  : <TfiArrowCircleDown className="text-[#070707] text-[28px] focus:outline-none"  /> }</span>
                </button>
                {openIndex === index && (
                  <div className="mt-6 text-[#4A4C56] inter leading-[160%] text-base">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
    

        </div>

        <div className=" mt-8 md:mt-0 hidden lg:block">
          <Image src={faqimg} alt="FAQ Image" className="object-cover rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;

