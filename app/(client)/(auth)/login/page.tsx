'use client';

import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
// import Image from 'next/image'; // Import the Image component from Next.js
// import logo from "./../../../../public/Logo.png"; // You can directly import static images like this in Next.js
import { FiLock } from 'react-icons/fi';
import { AiOutlineMail } from 'react-icons/ai';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className='max-w-[1200px] mx-auto sm:px-4 '>
      {/* <div className="header flex justify-between items-center mb-8 md:mb-12 pb-5 border-b border-[#E6E6E6]">
        <div className="left">
          <Image src={logo} alt="Logo" width={100} height={100} />
        </div>
        <div className="right">
          <button className='rounded-full border border-[#004D49] px-5 md:px-7 py-2 md:py-3 text-[#004D49]'>Sign Up</button>
        </div>
      </div> */}
      <div className="flex flex-col min-h-[90vh] justify-between items-center text-left mt-10">
        <div className="bg-white shadow-md rounded-lg p-8 md:p-8 w-full max-w-md sm:max-w-lg lg:max-w-[1200px]">
          <h2 className="text-[#004D49] text-[32px] dmSerif  md:text-[32px] font-normal leading-[130%] mb-2">
            Seamless Access to Your Coaching Journey <span className="wave"></span>
          </h2>
          <p className="text-[#58545E] text-base inter md:text-lg font-normal leading-[180%] w-full sm:w-[60%] mb-6 md:mb-10">
            Log in to explore expert coaches, book sessions, and take the first step toward achieving your personal goals.
          </p>
          <form className="w-full">
            <div className="mb-4 md:mb-6 text-left">
              <label className="block text-gray-600 inter mb-1">Email</label>
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                <AiOutlineMail className="text-gray-500" />
                <input
                  type="email"
                  placeholder="Example@email.com"
                  className="ml-2 flex-1 bg-transparent outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="mb-4 md:mb-6 text-left">
              <label className="block text-gray-600 inter mb-1">Password</label>
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                <FiLock className="text-gray-500" />
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  className="ml-2 flex-1 bg-transparent outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-x-0 sm:space-x-2 mb-4 md:mb-6">
              <div className="flex items-center space-x-2 mb-2 sm:mb-0">
                <input type="checkbox" id="coach" />
                <label className='inter' htmlFor="coach">Join as Coach</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="not-coach" />
                <label className='inter' htmlFor="not-coach">Not a Coach</label>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-[#FFF] inter rounded-lg border border-[#004D49] hover:text-white py-2  hover:bg-[#004D49] transition"
            >
              Log in
            </button>
            <div className="my-4 md:my-6 flex items-center justify-center">
              <span className="border-t border-[#CFDFE2] w-full"></span>
              <span className="mx-2 text-gray-500">Or</span>
              <span className="border-t border-[#CFDFE2] w-full"></span>
            </div>
            <button className="w-full flex items-center justify-center inter border border-gray-300 py-2  rounded-lg hover:bg-gray-200 transition">
              <FcGoogle className="mr-2" /> Sign in with Google
            </button>
          </form>
          <p className="text-center mt-4 text-gray-600">
            Don’t have an account? <a href="#" className="text-teal-600 hover:underline inter">Sign up</a>
          </p>
        </div>
        <div className="mt-6 md:mt-10 mb-10">
          <p className="text-[#58545E] text-center text-sm md:text-base inter">© 2025 ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </div>
  );
}