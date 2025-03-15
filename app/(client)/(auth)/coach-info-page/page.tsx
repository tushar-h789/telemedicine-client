"use client";

import { useState, useRef, useEffect } from "react";
import { BiUser, BiMap, BiBriefcase } from "react-icons/bi";
import { Dialog } from "@headlessui/react";
import { ChevronDown, Paperclip } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

// Update the language interface
interface Language {
  name: string;
  id: string;
}

export default function CoachInfoPage() {
  const [age, setAge] = useState("");
  const [experience, setExperience] = useState("");
  const [language, setLanguage] = useState<string[]>([]);
  const [education, setEducation] = useState("");
  const [location, setLocation] = useState("");
  const [certification, setCertification] = useState("");
  const [certificates, setCertificates] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [languageList, setLanguageList] = useState<Language[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);



  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAge(e.target.value.trim()); // Trim extra spaces
  };

  const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExperience(e.target.value);
    console.log("Experience updated:", e.target.value);
  };

  const handleEducationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEducation(e.target.value);
    console.log("Education updated:", e.target.value);
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e.target.value);
    console.log("Location updated:", e.target.value);
  };

  const handleCertificationChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setCertification(e.target.value);
  };

  const addCertificate = () => {
    if (certification.trim()) {
      setCertificates((prev) => [...prev, certification.trim()]);
      setCertification(""); // Clear input field after adding
    }
  };

  const removeCertificate = (index: number) => {
    setCertificates(certificates.filter((_, i) => i !== index));
  };

  const toggleLanguage = (lang: string) => {
    setLanguage((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("age", age);
    formData.append("experience", experience);
    formData.append("education", education);
    formData.append("location", location);
    formData.append("language", JSON.stringify(language));

    if (certificates.length > 0) {
      formData.append("certification", JSON.stringify(certificates));
    }

    if (selectedImage) {
      console.log("Uploading Image:", selectedImage.name);
      formData.append("image", selectedImage);
    } else {
      console.log("No Image Selected");
    }

    try {
      const response = await fetch("http://localhost:8000/api/v1/coachesinfo", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to create user");
      }

      const data = await response.json();
      console.log("Response:", data);
      toast.success("Information submitted successfully!");

      // Reset all form fields including file input
      setAge("");
      setExperience("");
      setEducation("");
      setLocation("");
      setLanguage([]);
      setCertification("");
      setCertificates([]);
      setSelectedImage(null);
      setSearch("");
      if (fileInputRef.current) {
        fileInputRef.current.value = ""; // Clear the file input
      }
    } catch (error) {
      console.log("Error:", error);
      toast.error("Failed to submit information. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchLanguages = async () => {
      const response = await fetch("http://localhost:8000/api/v1/alllanguage");
      const data = await response.json();
      console.log("Languages:", data.languages);
      setLanguageList(data.languages);
    };
    fetchLanguages();
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto sm:px-4">
      <Toaster position="top-right" />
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
            Sign up to connect with expert coaches, unlock personalized
            guidance, and start your journey toward growth and success.
          </p>
          <form className="w-full" onSubmit={handleSubmit}>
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
                    onChange={handleAgeChange}
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-600 mb-1 inter">
                  Education
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <BiBriefcase className="text-gray-500" />
                  <input
                    type="text"
                    placeholder="Enter your qualifications"
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                    value={education}
                    onChange={handleEducationChange}
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
              <div>
                <label className="block text-gray-600 mb-1 inter">
                  Experience
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <BiUser className="text-gray-500" />
                  <input
                    type="text"
                    placeholder="Work experience"
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                    value={experience}
                    onChange={handleExperienceChange}
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-600 mb-1 inter">
                  Location
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <BiMap className="text-gray-500" />
                  <input
                    type="text"
                    placeholder="Enter your location"
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                    value={location}
                    onChange={handleLocationChange}
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
              <div>
                <label className="block text-gray-600 mb-1 inter">
                  Language
                </label>
                <div
                  className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]"
                  onClick={() => setIsModalOpen(true)}
                >
                  <input
                    type="text"
                    placeholder="Select language"
                    className="flex-1 bg-transparent outline-none pr-8"
                    value={language.join(", ")}
                    readOnly
                  />
                  <ChevronDown className="w-5 h-5 cursor-pointer" />
                </div>
                {/* Modal */}
                <Dialog
                  open={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  className="fixed inset-0 flex items-center justify-center z-50 bg-black/40"
                >
                  <Dialog.Panel className="bg-white p-6 rounded-lg max-w-md w-full">
                    <Dialog.Title className="text-lg font-semibold">
                      Select Language
                    </Dialog.Title>

                    {/* Show selected languages */}
                    <div className="mt-2 flex flex-wrap gap-2">
                      {language.map((lang) => (
                        <span
                          key={lang}
                          className="px-3 py-1 bg-gray-200 rounded-md text-sm"
                        >
                          {lang}{" "}
                          <button
                            onClick={() => toggleLanguage(lang)}
                            className="ml-1 text-gray-600 hover:text-gray-800"
                          >
                            ✕
                          </button>
                        </span>
                      ))}
                    </div>

                    {/* Search input */}
                    <input
                      type="text"
                      placeholder="Search languages"
                      className="w-full border p-2 mt-2 rounded-md"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />

                    {/* Language list */}
                    <div className="max-h-40 overflow-y-auto mt-2">
                      {languageList
                        .filter((lang) =>
                          lang.name.toLowerCase().includes(search.toLowerCase())
                        )
                        .map((lang) => (
                          <div
                            key={lang.id}
                            className="flex items-center gap-2 py-1"
                          >
                            <input
                              type="checkbox"
                              checked={language.includes(lang.name)}
                              onChange={() => toggleLanguage(lang.name)}
                            />
                            <span>{lang.name}</span>
                          </div>
                        ))}
                    </div>
                    <div className="flex justify-end mt-4">
                      <button
                        onClick={() => setIsModalOpen(false)}
                        className="px-4 py-2 bg-gray-300 rounded-md"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => setIsModalOpen(false)}
                        className="ml-2 px-4 py-2 bg-teal-700 text-white rounded-md"
                      >
                        Done
                      </button>
                    </div>
                  </Dialog.Panel>
                </Dialog>
              </div>
              <div>
                <label className="block text-gray-600 mb-1 inter">
                  Certificate
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <input
                    type="text"
                    placeholder="Enter certificate name"
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                    value={certification}
                    onChange={handleCertificationChange}
                  />
                </div>

                {certificates.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {certificates.map((cert, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-200 rounded-md text-sm flex items-center"
                      >
                        {cert}
                        <button
                          onClick={() => removeCertificate(index)}
                          className="ml-2 text-gray-600 hover:text-gray-800"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center mt-5 gap-4">
                  <button
                    type="button"
                    onClick={addCertificate}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-teal-700 inter text-white"
                  >
                    Add Certificate
                    <Paperclip size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
              <div>
                <label className="block text-gray-600 mb-1 inter">
                  Profile Image
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleImageChange}
                    className="ml-2 flex-1 bg-transparent outline-none inter"
                  />
                </div>
                {selectedImage && (
                  <p className="mt-2 text-sm text-gray-600">
                    Selected: {selectedImage.name}
                  </p>
                )}
              </div>
            </div>

            <div className="">
              <button
                type="submit"
                className={`w-full mb-3.5 bg-[#FFF] rounded-[53px] border border-[#004D49] inter py-2  transition cursor-pointer hover:bg-green-800 hover:text-white ease-in-out duration-300 ${
                  loading ? "bg-gray-300 cursor-not-allowed" : ""
                }`}
                disabled={loading}
              >
                {loading ? "Loading..." : "Next"}
              </button>
              <button
                type="button"
                className="w-full bg-[#FFF] rounded-[53px] border border-[#fff] inter hover:border-[#004D49] py-2  transition cursor-pointer hover:bg-green-800 hover:text-white ease-in-out duration-300 "
              >
                Back
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="mt-6 md:mt-10 mb-10">
        <p className="text-[#58545E] text-center text-sm md:text-base inter">
          © 2025 ALL RIGHTS RESERVED
        </p>
      </div>
    </div>
  );
}
