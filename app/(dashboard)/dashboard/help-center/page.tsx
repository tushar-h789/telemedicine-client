"use client"


import React from "react";


import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";

const HelpCenter = () => {

  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="">
      <header>
        <h1 className="dmSerif text-[#00201F] text-2xl leading-[150%]">Help & Center</h1>
        <p className='text-[#A4A4A4] mt-[2px] inter text-sm leading-[160%]'>there is the latest update for the last 7 days. check now</p>
      </header>
      <div className="bg-white  md:p-5 p-2 mt-6">
        <div className="flex items-center gap-4 mb-6">
          <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
            <path d="M8.00065 1.83334C4.32732 1.83334 1.33398 4.82668 1.33398 8.50001C1.33398 12.1733 4.32732 15.1667 8.00065 15.1667C11.674 15.1667 14.6673 12.1733 14.6673 8.50001C14.6673 4.82668 11.674 1.83334 8.00065 1.83334ZM7.50065 5.83334C7.50065 5.56001 7.72732 5.33334 8.00065 5.33334C8.27398 5.33334 8.50065 5.56001 8.50065 5.83334V9.16668C8.50065 9.44001 8.27398 9.66668 8.00065 9.66668C7.72732 9.66668 7.50065 9.44001 7.50065 9.16668V5.83334ZM8.61398 11.42C8.58065 11.5067 8.53398 11.5733 8.47398 11.64C8.40732 11.7 8.33398 11.7467 8.25398 11.78C8.17398 11.8133 8.08732 11.8333 8.00065 11.8333C7.91398 11.8333 7.82732 11.8133 7.74732 11.78C7.66732 11.7467 7.59398 11.7 7.52732 11.64C7.46732 11.5733 7.42065 11.5067 7.38732 11.42C7.35398 11.34 7.33398 11.2533 7.33398 11.1667C7.33398 11.08 7.35398 10.9933 7.38732 10.9133C7.42065 10.8333 7.46732 10.76 7.52732 10.6933C7.59398 10.6333 7.66732 10.5867 7.74732 10.5533C7.90732 10.4867 8.09398 10.4867 8.25398 10.5533C8.33398 10.5867 8.40732 10.6333 8.47398 10.6933C8.53398 10.76 8.58065 10.8333 8.61398 10.9133C8.64732 10.9933 8.66732 11.08 8.66732 11.1667C8.66732 11.2533 8.64732 11.34 8.61398 11.42Z" fill="#004D49" />
          </svg>
          </span>
          <h2 className="inter text-sm txt-[#1E1E1E] leading-[160%]"> FAQ</h2>
        </div>
        <div className="">
          <div className=" w-full">
            <div className=" space-y-6">
              {faqData.map((faq, index) => (
                <div  onClick={() => handleToggle(index)} key={index} className={`border-[.5px] cursor-pointer border-[#E9E9EA]  rounded-[8px] md:py-6 md:px-4 py-4 px-2  text-[#58545E]"}`}>
                  <button
                    className="w-full text-left  flex justify-between items-center cursor-pointer "
                  >
                    <div className="flex items-center gap-2">
                    <span className=" inter leading-[160%] xl:text-2xl md:text-lg text-sm">{faq.question}</span>
                    </div>
                    <span>{openIndex === index ? <IoIosArrowUp className={`  rounded-full md:text-2xl text-lg  `} /> : <IoIosArrowDown className="md:text-2xl text-lg focus:outline-none" />}</span>
                  </button>
                  {openIndex === index && (
                    <div className="md:mt-6 mt-4 text-[#4A4C56] inter leading-[160%] md:text-base text-sm">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
              <div className="text-center w-full ">
                <h2 className="inter leading-[150%] font-semibold md:text-[20px] text-lg text-[#004D49]">Didn&apos;t Find your Questions?</h2>
                <button className="bg-[#004D49] mt-4 text-white font-medium leading-[160%] inter text-sm px-6 py-[10px] rounded-[4px]">Contact Support</button>
              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;

const faqData = [
  {
    question: "What is an admin medical platform?",
    answer: "An admin medical platform is a software solution designed to streamline and automate administrative tasks within a healthcare organization. It helps healthcare providers and administrators manage patient records, appointments, billing, and other administrative functions efficiently.",
  },
  {
    question: "What are the key features of an admin medical platform?",
    answer: "An admin medical platform is a software solution designed to streamline and automate administrative tasks within a healthcare organization. It helps healthcare providers and administrators manage patient records, appointments, billing, and other administrative functions efficiently.",
  },
  {
    question: "How does an admin medical platform benefit healthcare organizations?",
    answer: "You can manage your schedule through our platform by setting available times.",
  },
  {
    question: "Is an admin medical platform compliant with healthcare regulations?",
    answer: "Maintain a detailed and professional profile, request client reviews, and actively manage your availability to increase bookings.", // optional image for the right side
  },
  {
    question: "Can an admin medical platform integrate with other systems?",
    answer: "Maintain a detailed and professional profile, request client reviews, and actively manage your availability to increase bookings.", // optional image for the right side
  },
];