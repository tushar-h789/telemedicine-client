'use client';

import { useState } from 'react';
import { BiUser, BiMap, BiBriefcase } from 'react-icons/bi';
import { Dialog } from '@headlessui/react';
import { Paperclip } from 'lucide-react';

// import Image from 'next/image';
// import logo from "./../../../../public/Logo.png";
// import profilePic from "./../../../../public/Ellipse.png";
// import { FiChevronDown } from 'react-icons/fi';


export default function CoachInfoPage() {
    const [age, setAge] = useState('');
    const [experience, setExperience] = useState('');
    const [language, setLanguage] = useState([]);
    const [education, setEducation] = useState('');
    const [location, setLocation] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState('');

    const languages = ["English", "French", "Mandarin Chinese", "Japanese", "German", "Spanish", "Italian", "Russian", "Arabic", "Portuguese"];

    const filteredLanguages = languages.filter(lang => lang.toLowerCase().includes(search.toLowerCase()));

    const toggleLanguage = (lang: string) => {
        if (language.includes(lang as never)) {
            setLanguage(language.filter(l => l !== lang));
        } else {
            setLanguage([...language, lang as never]);
        }
    };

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
                    <h2 className="text-[#004D49] text-[24px] md:text-[32px] dmSerif font-normal leading-[130%] mb-2">
                        Enter Your Information
                    </h2>
                    <p className="text-[#58545E] text-base md:text-lg font-normal inter leading-[180%] w-full sm:w-[60%] mb-6 md:mb-10">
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
                                <label className="block text-gray-600 mb-1 inter">Education</label>
                                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                                    <BiBriefcase className="text-gray-500" />
                                    <input
                                        type="text"
                                        placeholder="Enter your qualifications"
                                        className="ml-2 flex-1 bg-transparent outline-none inter"
                                        value={education}
                                        onChange={(e) => setEducation(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
                            <div>
                                <label className="block text-gray-600 mb-1 inter">Experience</label>
                                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                                    <BiUser className="text-gray-500" />
                                    <input
                                        type="text"
                                        placeholder="Work experience"
                                        className="ml-2 flex-1 bg-transparent outline-none inter"
                                        value={experience}
                                        onChange={(e) => setExperience(e.target.value)}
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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
                            <div>
                                <label className="block text-gray-600 mb-1 inter">Language</label>
                                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]" onClick={() => setIsModalOpen(true)}>
                                    <input
                                        type="text"
                                        placeholder="Select language"
                                        className="ml-2 flex-1 bg-transparent outline-none"
                                        value={language.join(", ")}
                                        readOnly
                                    />
                                </div>
                                {/* Modal */}
                                <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
                                    <Dialog.Panel className="bg-white p-6 rounded-lg max-w-md w-full">
                                        <Dialog.Title className="text-lg font-semibold">Select Language</Dialog.Title>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            {language.map(lang => (
                                                <span key={lang} className="px-3 py-1 bg-gray-200 rounded-md text-sm">{lang} <button onClick={() => toggleLanguage(lang)}>✕</button></span>
                                            ))}
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Search"
                                            className="w-full border p-2 mt-2 rounded-md"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                        />
                                        <div className="max-h-40 overflow-y-auto mt-2">
                                            {filteredLanguages.map(lang => (
                                                <div key={lang} className="flex items-center gap-2 py-1">
                                                    <input type="checkbox" checked={language.includes(lang as never)} onChange={() => toggleLanguage(lang)} />
                                                    <span>{lang}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex justify-end mt-4">
                                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded-md">Cancel</button>
                                            <button onClick={() => setIsModalOpen(false)} className="ml-2 px-4 py-2 bg-teal-700 text-white rounded-md">Done</button>
                                        </div>
                                    </Dialog.Panel>
                                </Dialog>


                            </div>
                            <div>
                                <label className="block text-gray-600 mb-1 inter">Certificate</label>
                                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                                    <input
                                        type="text"
                                        placeholder="Write your answer"
                                        className="ml-2 flex-1 bg-transparent outline-none inter"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                    />
                                </div>


                                <div className="flex items-center mt-5 gap-4">
                                    {/* Upload Button with Paperclip Icon */}
                                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-teal-700 inter text-white">
                                        Upload
                                        <Paperclip size={16} />
                                    </button>
                                    {/* Add More Button */}
                                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-200 inter text-black">
                                        Add more +
                                    </button>

                                </div>
                            </div>
                        </div>

                        <div className="">
                            <button
                                type="submit"
                                className="w-full mb-3.5 bg-[#FFF] rounded-[53px] border border-[#004D49] inter py-2  transition"
                            >
                                Next
                            </button>
                            <button
                                type="button"
                                className="w-full bg-[#FFF] rounded-[53px] border border-[#fff] inter hover:border-[#004D49] py-2  transition"
                            >
                                Back
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <div className="mt-6 md:mt-10 mb-10">
                <p className="text-[#58545E] text-center text-sm md:text-base inter">© 2025 ALL RIGHTS RESERVED</p>
            </div>
        </div>
    );
}









































