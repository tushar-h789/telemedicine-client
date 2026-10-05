import React from "react";

import logo from "@/public/Logo (1).png";
import Image from "next/image";
import Link from "next/link";
import { ImYoutube } from "react-icons/im";
import { IoLogoLinkedin } from "react-icons/io";
import { IoLogoFacebook } from "react-icons/io5";

import { Poppins } from "next/font/google";
import "@/app/globals.css";

const poppins = Poppins({
  weight: ["400", "600", "700"], // Choose weights based on your need
  subsets: ["latin"],
});

const Footer = () => {
  return (
    <div className="relative overflow-hidden z-30 ">
      {/* <div className='absolute top-0  z-10 bg-[#004D49] rounded-t-[50%] w-[3000px] h-full'>
        
            </div> */}
      <div className=" w-[270%]  2xl:w-[130%] h-[143%] md:h-[147%] lg:h-[148%] xl:w-[140%] lg:w-[156%]  md:w-[200%]   mx-auto bg-[#004D49] absolute -bottom-[28rem] -left-[360px] lg:-left-[286px] xl:-left-[288px] 2xl:-left-[278px]  md:-left-[382px] rounded-l-[50%] rounded-b-[50%] rounded-r-[50%] colorDiv"></div>
      <div className="container text-white lg:pt-[135px] md:pt-[100px] pt-[80px] lg:pb-[40px] md:pb-[30px] pb-[20px] mx-auto px-5 2xl:px-0 relative z-20">
        {/* Main Heading */}
        <div className="text-center mb-8 max-w-[571px] mx-auto">
          <h2 className="text-4xl mb-8 w-full dmSerif lg:text-[48px] md:text-[36px] text-[32px] leading-[120%] ">
            Take the First Step Toward a Better You!
          </h2>
          <div className="relative">
            <input
              type="email"
              placeholder="Enter email address"
              className="lg:pl-6 focus:outline-none md:pl-4 pl-3 py-3 w-full border  rounded-[48px] text-[#777980]  text-lg leading-[180%] inter bg-white "
            />
            <button className="bg-[#004D49] absolute right-2 top-[50%] h-[48px] -translate-y-[50%] inter text-base capitalize tracking-[0.08px] leading-[140%] text-white rounded-[57px] lg:w-[187px]  w-[130px] py-3 px-4  ">
              Join Now
            </button>
          </div>
        </div>

        {/* Footer Content */}
        <div className="flex lg:flex-row flex-col gap-10  lg:mt-[113px] ">
          {/* Column 1: Logo and description */}
          <div className="lg:w-[30%]">
            <div className="text-center ">
              <Link href="/">
                <Image src={logo} alt="logo" className="mx-auto lg:mx-0" />
              </Link>
            </div>
            <p className="inter text-center lg:text-left md:text-lg text-base w-] leading-[180%] lg:mt-6 mt-4">
              Empowering your journey with expert coaching services tailored to
              your personal goals.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:flex grid grid-cols-2 justify-items-center lg:w-[69%]  md:justify-around gap-10">
            <div className="">
              <h3 className="lg:text-[32px] md:text-[28px] text-[24px] leading-[130%] dmSerif mb-6">
                Quick Links
              </h3>
              <ul className="space-y-6 inter md:text-lg text-base leading-[180%]">
                <li>
                  <Link href="/login" className="">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="">
                    Service
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="">
                    How it work
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="">
                    Find a Coach
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Us */}
            <div className="">
              <h3 className="lg:text-[32px] md:text-[28px] text-[24px] leading-[130%] dmSerif mb-6">
                Contact Us
              </h3>
              <ul className="space-y-6 inter md:text-lg text-base leading-[180%]">
                <li className="flex items-center gap-2">
                  {" "}
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M17 12C19.7614 12 22 9.76142 22 7C22 4.23858 19.7614 2 17 2C14.2386 2 12 4.23858 12 7C12 7.79984 12.1878 8.55582 12.5217 9.22624C12.6105 9.4044 12.64 9.60803 12.5886 9.80031L12.2908 10.9133C12.1615 11.3965 12.6035 11.8385 13.0867 11.7092L14.1997 11.4114C14.392 11.36 14.5956 11.3895 14.7738 11.4783C15.4442 11.8122 16.2002 12 17 12Z"
                        fill="white"
                      />
                      <path
                        d="M8.03759 7.31617L8.6866 8.4791C9.2723 9.52858 9.03718 10.9053 8.11471 11.8278C8.11471 11.8278 8.11471 11.8278 8.11471 11.8278C8.11459 11.8279 6.99588 12.9468 9.02451 14.9755C11.0525 17.0035 12.1714 15.8861 12.1722 15.8853C12.1722 15.8853 12.1722 15.8853 12.1722 15.8853C13.0947 14.9628 14.4714 14.7277 15.5209 15.3134L16.6838 15.9624C18.2686 16.8468 18.4557 19.0692 17.0628 20.4622C16.2258 21.2992 15.2004 21.9505 14.0669 21.9934C12.1588 22.0658 8.91828 21.5829 5.6677 18.3323C2.41713 15.0817 1.93421 11.8412 2.00655 9.93309C2.04952 8.7996 2.7008 7.77423 3.53781 6.93723C4.93076 5.54428 7.15317 5.73144 8.03759 7.31617Z"
                        fill="white"
                      />
                    </svg>
                  </span>{" "}
                  (417) 623-3584
                </li>
                <li className="flex items-center gap-2">
                  {" "}
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C7.58172 2 4 6.00258 4 10.5C4 14.9622 6.55332 19.8124 10.5371 21.6744C11.4657 22.1085 12.5343 22.1085 13.4629 21.6744C17.4467 19.8124 20 14.9622 20 10.5C20 6.00258 16.4183 2 12 2ZM12 12C13.1046 12 14 11.1046 14 10C14 8.89543 13.1046 8 12 8C10.8954 8 10 8.89543 10 10C10 11.1046 10.8954 12 12 12Z"
                        fill="white"
                      />
                    </svg>
                  </span>{" "}
                  Joplin MO 64804
                </li>
                <li className="flex items-center gap-2">
                  {" "}
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157ZM18.5762 7.51986C18.8413 7.83807 18.7983 8.31099 18.4801 8.57617L16.2837 10.4066C15.3973 11.1452 14.6789 11.7439 14.0448 12.1517C13.3843 12.5765 12.7411 12.8449 12 12.8449C11.2589 12.8449 10.6157 12.5765 9.95518 12.1517C9.32112 11.7439 8.60271 11.1452 7.71636 10.4066L5.51986 8.57617C5.20165 8.31099 5.15866 7.83807 5.42383 7.51986C5.68901 7.20165 6.16193 7.15866 6.48014 7.42383L8.63903 9.22291C9.57199 10.0004 10.2197 10.5384 10.7666 10.8901C11.2959 11.2306 11.6549 11.3449 12 11.3449C12.3451 11.3449 12.7041 11.2306 13.2334 10.8901C13.7803 10.5384 14.428 10.0004 15.361 9.22291L17.5199 7.42383C17.8381 7.15866 18.311 7.20165 18.5762 7.51986Z"
                        fill="white"
                      />
                    </svg>
                  </span>{" "}
                  hello@marmic.com
                </li>
              </ul>
            </div>

            {/* Column 4: Social Media */}
            <div className="">
              <h3 className="lg:text-[32px] md:text-[28px] text-[24px] leading-[130%] dmSerif mb-6">
                Social Media
              </h3>
              <div className="flex space-x-4">
                <a href="#" className="text-3xl">
                  <ImYoutube />
                </a>
                <a href="#" className="text-3xl">
                  <IoLogoFacebook />
                </a>
                <a href="#" className="text-3xl">
                  <IoLogoLinkedin />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom text */}
        <div className="border-t border-[#E6E6E6] lg:mt-[70px] md:mt-[50px] mt-[30px]">
          <div className="flex md:flex-row flex-col gap-3 justify-between items-center mt-5 text-white inter text-base leading-[180%]">
            <p>
              ©2025 <span className="text-[#E9E9E9]">Tive COACHING</span> | All
              right reserved.
            </p>
            <div
              className={`leading-[112%] tracking-[-0.35px] text-sm ${poppins.className}`}
            >
              <a href="#" className="mr-4">
                Privacy Policy
              </a>
              <a href="#" className="">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
