"use client";

import Link from "next/link";
import React, { useState } from "react";
import logo from "@/public/Logo.png";
import Image from "next/image";
import { CiMenuFries } from "react-icons/ci";
import { IoClose } from "react-icons/io5";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
      <div className="sticky top-0 left-0 z-100 bg-white w-full border-b border-[#E6E6E6]">
        <div className="max-w-[1200px] mx-auto px-5 2xl:px-0 flex items-center justify-between md:text-lg text-base relative leading-[180%] inter">
          <div className="py-[10.3px]">
            <Link href="/">
              {" "}
              <Image src={logo} alt="logo" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-[30px]">
            <ul className="flex items-center gap-6 leading-[180%]">
              <Link href="/about-us">
                <li className="cursor-pointer ">About us</li>
              </Link>
              <Link href="/contact-us">
                {" "}
                <li className="cursor-pointer ">Find a coach</li>{" "}
              </Link>
              <Link href="/service">
                <li className="cursor-pointer ">Service</li>
              </Link>
              {/* <Link href="/coach-list">
                <li className='cursor-pointer '>Coach List</li>
              </Link>
              
              <Link href="/profile-details">
                <li className='cursor-pointer '>Profile Details</li>
              </Link>
              <Link href="/support">
                <li className='cursor-pointer '>Support</li>
              </Link>
              <Link href="/coach-hair">
                <li className='cursor-pointer '>Coach Hair</li>
              </Link>
              <Link href="/coach-info-page">
                <li className='cursor-pointer '>Coach Info Page</li>
              </Link> */}
              {/* <Link href="/user-info-page">
                <li className='cursor-pointer '>User Info Page</li>
              </Link> */}
            </ul>
          </div>
          <div
            className="hidden 
           md:flex items-center gap-2 leading-[180%]"
          >
            <button>
              <Link
                href="/login"
                className="px-[28px] py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
              >
                Log in
              </Link>
            </button>
            <button>
              <Link
                href="/sign-up"
                className="px-[28px] py-3 border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[100px] font-medium"
              >
                Sign up
              </Link>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-full"
            onClick={() => setOpenMenu(!openMenu)}
          >
            {openMenu ? <IoClose size={24} /> : <CiMenuFries size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed top-0 z-100 left-0 h-screen bg-white w-[250px] transform transition-transform duration-300 md:hidden ${
          openMenu ? "translate-x-0" : "-translate-x-full"
        } shadow-lg`}
      >
        <div className="py-[10.3px]">
          <Link href="/">
            {" "}
            <Image src={logo} alt="logo" />
          </Link>
        </div>
        <div className="p-5">
          <ul className="flex flex-col gap-2 leading-[180%] ">
            <li className="cursor-pointer hover:text-[#004D49]">About us</li>
            <li className="cursor-pointer hover:text-[#004D49]">
              Find a coach
            </li>
            <li className="cursor-pointer hover:text-[#004D49]">Service</li>
          </ul>

          <div className="mt-10 flex flex-col gap-3">
            <Link
              href="/login"
              className="px-[16px] py-2 border border-[#004D49] text-[#004D49] rounded-[100px] font-medium text-center"
            >
              Log in
            </Link>
            <Link
              href="/sign-up"
              className="px-[16px] py-2 bg-[#004D49] rounded-[100px] font-medium text-white text-center"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
