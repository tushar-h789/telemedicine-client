'use client';

import { useState } from 'react';
import { AiOutlineGlobal } from 'react-icons/ai';
import { BiUser, BiMap } from 'react-icons/bi';
// import Image from 'next/image';
// import logo from "./../../../../public/Logo.png";
// import profilePic from "./../../../../public/Ellipse.png";
// import { FiChevronDown } from 'react-icons/fi';

export default function UserInfoPage() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [language, setLanguage] = useState('');
  const [location, setLocation] = useState('');

  return (
    <div className='max-w-[1200px] mx-auto sm:px-4'>
      {/* <div className="header flex justify-between items-center py-4 border-b border-[#E6E6E6]">
        <Image src={logo} alt="Logo" width={120} height={40} />
        <div className="flex items-center space-x-2 cursor-pointer">
          <Image src={profilePic} alt="Profile" width={40} height={40} className="rounded-full" />
          <FiChevronDown className="text-gray-600" />
        </div>
      </div> */}
      <div className="flex flex-col min-h-[90vh] justify-center items-center text-left">
        <div className="bg-white shadow-md rounded-lg p-8 md:p-8 w-full max-w-md sm:max-w-lg lg:max-w-[1200px]">
          <h2 className="text-[#004D49] text-[24px] md:text-[32px] font-normal leading-[130%] dmSerif mb-2">
            Enter Your <span className="font-semibold">Information</span>
          </h2>
          <p className="text-[#58545E] text-base md:text-lg font-normal leading-[180%] inter w-full sm:w-[60%] mb-6 md:mb-10">
            Sign up to connect with expert coaches, unlock personalized guidance, and start your journey toward growth and success.
          </p>
          <form className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
              <div>
                <label className="block text-gray-600 mb-1 inter">Age</label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <BiUser className="text-gray-500" />
                  <input
                    type="number"
                    placeholder="Enter your age"
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-600 mb-1 inter">Language</label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <AiOutlineGlobal className="text-gray-500" />
                  <select
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option value="">Select language</option>
                    <option value="English">English</option>
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
              <div>
                <label className="block text-gray-600 mb-1 inter">Gender</label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <BiUser className="text-gray-500" />
                  <input
                    type="text"
                    placeholder="Work experience"
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-600 mb-1 inter">Location</label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <BiMap className="text-gray-500" />
                  <input
                    type="text"
                    placeholder="Enter your location"
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="">
              <button
                type="submit"
                className="w-full mb-3.5 bg-[#FFF] rounded-[53px] inter border border-[#004D49] py-2  transition"
              >
                Next
              </button>
              <button
                type="button"
                className="w-full bg-[#FFF] rounded-[53px] border inter border-[#fff] hover:border-[#004D49] py-2  transition"
              >
                Back
              </button>
            </div>
          </form>
        </div>
        <div className="mt-6 md:mt-10 mb-10">
          <p className="text-[#58545E] text-center text-sm md:text-base inter">© 2025 ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </div>
  );
}
