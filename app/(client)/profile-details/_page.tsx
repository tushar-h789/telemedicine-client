// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import coverImage from "@/public/img/profile-details/cover.png";
// import profileImage from "@/public/img/profile-details/profile.png";
// import Link from "next/link";
// import ServiceCard from "./_components/ServiceCard";
// import frameOne from "@/public/img/profile-details/frame-1.png";
// import frameTwo from "@/public/img/profile-details/frame-2.png";
// import frameThree from "@/public/img/profile-details/frame-3.png";
// import frameFour from "@/public/img/profile-details/frame-4.png";
// import frameFive from "@/public/img/profile-details/frame-5.png";
// import frameSix from "@/public/img/profile-details/frame-6.png";
// import Suggestedcoach from "../_components/_landing_page/shared/Suggestedcoach";
// import { TestHeader, TestiData } from "../_components/_landing_page/shared/data/testiData";
// import Testimonials from "../_components/_landing_page/shared/Testimonials";

// export default function ProfileDetails() {
//   const [activeTab, setActiveTab] = useState("Service facilities");

//   return (
//     <div>
//       <div className="relative">
//         {/* Hero Banner Image */}
//         <div className="w-full h-[150px] md:h-[250px] lg:h-[476px]  overflow-hidden px-10 my-10">
//           <Image
//             src={coverImage}
//             alt="Profile Banner"
//             className="w-full h-full object-cover rounded-3xl"
//           />
//         </div>

//         {/* Profile Content */}
//         <div className="max-w-4xl mx-auto px-4 pb-8 container">
//           {/* Profile Image + Info Section */}
//           <div className="relative md:flex items-start gap-8 -mt-20 ml-10 md:ml-16 lg:ml-0 md:-mt-24 lg:-mt-36">
//             {/* Profile Image */}
//             <div className="relative z-10">
//               <Image
//                 src={profileImage}
//                 alt="Profile Picture"
//                 className="w-[100px] h-[100px] md:w-[150px] md:h-[150px] lg:w-[280px] lg:h-[280px] rounded-full border-4 border-white"
//               />
//             </div>

//             {/* Profile Info */}
//             <div className="flex-1  md:pt-24 lg:pt-36 flex items-start justify-between">
//               <div>
//                 <h1 className="text-[24px] md:text-[40px] font-normal dmSerif text-[#004D49]">
//                   Jerome Bell
//                 </h1>
//                 <p className="text-gray-600 text-[18px] font-normal inter">
//                   Wellness coach
//                 </p>
//                 <div className="flex items-center gap-1 mt-1">
//                   <span className="text-yellow-400">⭐</span>
//                   <span className="text-[18px] font-normal inter dmSerif text-[#06000F]">
//                     Top Rated
//                   </span>
//                 </div>
//               </div>

//               <div className="text-right">
//                 <button>
//                   <Link
//                     href="/coach-hair"
//                     className="px-[28px] py-3  bg-[#004D49] rounded-[100px] font-medium text-white hover:bg-[#004D49]/90 transition-all duration-300 ease-in-out "
//                   >
//                     Hire Coach
//                   </Link>
//                 </button>

//                 <div className="mt-6">
//                   <p className="text-[#58545E] text-[18px] lg:text-[24px] leading-[180%]  font-medium inter">
//                     $100 - $200
//                   </p>
//                   <p className="text-[#58545E] text-[18px] md:text-[20px] lg:text-[24px] leading-[180%]  font-medium inter">
//                     Instant/Monthly
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* About Section */}
//           <div className="mt-8">
//             <h2 className="text-[32px] font-medium mb-4 dmSerif text-[#06000F]">
//               About Us
//             </h2>
//             <p className="text-[#58545E] text-[18px] leading-[180%]  font-normal inter">
//               I&apos;m Jerome Bell, a certified wellness coach with 8 years of
//               experience helping individuals like you lead healthier, more
//               balanced lives. My approach combines proven techniques in
//               mindfulness, nutrition, fitness, and stress management to create
//               personalized solutions that work for your unique lifestyle.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Reviews Section */}
//       <div className="bg-[#F5F5F5] py-[120px]">
//         <div className=" mx-auto px-4 pb-8 container ">
//           <div className="border-b border-gray-200">
//             <nav className="flex flex-col md:flex-row gap-8 inter text-lg  font-medium">
//               {[
//                 "Service facilities",
//                 "Pricing",
//                 "Certification",
//                 "Rating",
//                 "Schedule",
//                 "Additional Skills",
//               ].map((tab) => (
//                 <button
//                   key={tab}
//                   className={`py-4 px-1 border-b-2 transition-all ${
//                     activeTab === tab
//                       ? "border-[#004D49] text-[#004D49] font-medium"
//                       : "border-transparent text-[#58545E] hover:border-[#004D49] hover:text-[#004D49]"
//                   }`}
//                   onClick={() => setActiveTab(tab)}
//                 >
//                   {tab}
//                 </button>
//               ))}
//             </nav>
//           </div>

//         </div>
//       </div>
//       <div>
//       <Testimonials testimonials={TestiData} TestHeader = {TestHeader}></Testimonials>
//       </div>
//       <div className="bg-[#E6EDED]">
//       <Suggestedcoach/>

//       </div>
//     </div>
//   );
// }
