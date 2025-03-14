// CoachProfile.tsx
"use client";

import React from 'react';
import Image, { StaticImageData } from 'next/image';
import { Star, MapPin, Clock, Phone, Mail, User, Eye, Trash2, Pencil } from 'lucide-react';
import { useState } from 'react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import SkillComponent from './_components/SkillComponent';
import CertificateComponent from './_components/CertificateComponent';
import EducationComponent from './_components/EducationComponent';

interface Skill {
  id: number;
  name: string;
}

interface Certification {
  id: number;
  title: string;
  institution: string;
  year: string;
}

interface Education {
  id: number;
  institution: string;
  degree: string;
}

interface CoachData {
  name: string;
  title: string;
  location: string;
  hours: string;
  isTopRated: boolean;
  about: string;
  profileImage: StaticImageData | string;
  personalInfo: {
    phone: string;
    email: string;
    age: number;
  };
  skills: Skill[];
  certifications: Certification[];
  education: Education[];
}

interface CoachProfileProps {
  coach: CoachData;
}

type PersonalInfo = {
  id: number;
  label: string;
  value: string | number;
}

const ProfilePage : React.FC<CoachProfileProps> = ({ coach }: CoachProfileProps) => {
  const [personalInfoOpen, setPersonalInfoOpen] = useState(false);

  const [personalInfoValue, setPersonalInfoValue] = useState<PersonalInfo[]>([
    {
      id: 1,
      label: "Phone Number",
      value: coach.personalInfo.phone,
    },
    {
      id: 2,
      label: "Email Address",
      value: coach.personalInfo.email,
    },
    {
      id: 3,
      label: "Age",
      value: coach.personalInfo.age
    }
  ])

  const [tempValues, setTempValues] =
    useState<PersonalInfo[]>(personalInfoValue);

  const updateValue = (id: number, newValue: string | number) => {
    setPersonalInfoValue((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, value: typeof item.value === 'number' ? Number(newValue) : String(newValue) } : item
      )
    );
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    const emailInput = document.getElementById('email') as HTMLInputElement;

    if (emailInput.checkValidity()) {
      setTempValues(personalInfoValue);
      setPersonalInfoOpen(false);
    }
  };

  return (
    <div className="p-4 inter">
      <div className="md:mb-4 mb-3">
        <h1 className="lg:text-2xl md:text-xl text-lg text-[#004D49] dmSerif leading-[150%]">
          Coach Profile
        </h1>
      </div>

      {/* Header with Profile Image and Basic Info */}
      <div className="flex flex-col md:flex-row items-start gap-4 border-b border-[#DCE4E8] pb-[18px] ">
        <div className="relative">
          <div className=" rounded-full overflow-hidden">
            <Image
              src={coach.profileImage}
              alt={coach.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="w-full">
          <div className="flex  w-full gap-2 justify-between items-start">
            <div className='w-full sm:w-auto'>
              <div className="flex items-center gap-2">
                <h2 className=" md:text-xl sm:text-lg text-base text-[#004D49] font-semibold leading-[150%]">{coach.name}</h2>
                <button>
                  <svg xmlns="http://www.w3.org/2000/svg" className='md:w-[20px] w-[16px] ' viewBox="0 0 20 20" fill="none">
                    <path d="M16.4583 12.5V15C16.4583 17.015 15.3483 18.125 13.3333 18.125H5C2.985 18.125 1.875 17.015 1.875 15V6.66667C1.875 4.65167 2.985 3.54167 5 3.54167H7.5C7.845 3.54167 8.125 3.82167 8.125 4.16667C8.125 4.51167 7.845 4.79167 7.5 4.79167H5C3.68583 4.79167 3.125 5.3525 3.125 6.66667V15C3.125 16.3142 3.68583 16.875 5 16.875H13.3333C14.6475 16.875 15.2083 16.3142 15.2083 15V12.5C15.2083 12.155 15.4883 11.875 15.8333 11.875C16.1783 11.875 16.4583 12.155 16.4583 12.5ZM18.125 5.04667C18.1242 5.53583 17.9333 5.995 17.5867 6.34L10.1175 13.7758C9.99999 13.8925 9.84167 13.9583 9.67667 13.9583H6.66667C6.32167 13.9583 6.04167 13.6783 6.04167 13.3333V10.3242C6.04167 10.1592 6.10666 9.99999 6.22416 9.88332L13.66 2.41333C14.0042 2.06666 14.4641 1.87583 14.9533 1.875C14.9541 1.875 14.955 1.875 14.9559 1.875C15.4442 1.875 15.9034 2.065 16.2492 2.41084L17.59 3.75168C17.935 4.09751 18.1258 4.5575 18.125 5.04667ZM14.6808 7.46918L12.5308 5.31916L7.29167 10.5825V12.7092H9.41834L14.6808 7.46918ZM16.875 5.04499C16.875 4.88999 16.815 4.74418 16.7058 4.63501L15.365 3.29417C15.2558 3.185 15.11 3.125 14.9559 3.125H14.955C14.8 3.125 14.655 3.18584 14.5458 3.29501L13.4133 4.4325L15.5675 6.58666L16.705 5.45418C16.8142 5.34584 16.8742 5.19999 16.875 5.04499Z" fill="#004D49" />
                  </svg>
                </button>
              </div>
              <p className="text-[#A4A4A4] md:text-base sm:text-sm text-xs">{coach.title}</p>

              <div className="flex flex-wrap md:gap-6 gap-2 mt-2">
                <div className="flex items-center gap-1 text-[#4A4A4A]">
                  <MapPin className="md:w-4 md:h-4 w-3 h-3" />
                  <span className="md:text-base sm:text-sm text-xs">{coach.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[#4A4A4A]">
                  <Clock className="md:w-4 md:h-4 w-3 h-3" />
                  <span className="md:text-base sm:text-sm text-xs">{coach.hours}</span>
                </div>
              </div>

              {coach.isTopRated && (
                <div className="flex items-center gap-1 mt-2">
                  <Star className="md:w-4 md:h-4 w-3 h-3 text-yellow-400" fill="gold" />
                  <span className="font-medium text-[#06000F] leading-[160%] md:text-base sm:text-sm text-xs">Top Rated</span>
                </div>
              )}
            </div>

            <div className="flex w-full sm:w-auto md:flex-row flex-col gap-2">
              <button className="border md:text-base sm:text-sm text-xs border-[#DCE4E8] rounded-md md:px-4 px-2 md:py-2 py-2 flex items-center gap-2">
                <Eye className="md:w-4 md:h-4 w-3 h-3" />
                <span>Preview</span>
              </button>
              <button className="border md:text-base sm:text-sm text-xs border-[#EB3D4D]  rounded-md md:px-4 px-2 md:py-2 py-2 flex items-center gap-2 text-red-500">
                <Trash2 className="md:w-4 md:h-4 w-3 h-3" />
                <span>Remove Account</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="p-6">
        <h2 className="lg:text-2xl md:text-xl text-lg leading-[150%] dmSerif text-[#004D49]  mb-4">About Us</h2>
        <p className="text-[#58545E] leading-[160%] md:text-base text-sm  font-normal inter">{coach.about}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:gap-6 md:gap-3 gap-2 mt-6">
        {/* Personal Information */}
        <div className="border border-[#DCE4E8] rounded-[12px]  md:p-4 p-2 xl:p-6">
          <div className="flex justify-between items-center">
            <h2 className="xl:text-2xl md:text-xl text-lg leading-[150%] dmSerif text-[#004D49] mb-4">
              Personal Information
            </h2>
            <Dialog open={personalInfoOpen} onOpenChange={setPersonalInfoOpen}>
              <DialogTrigger asChild>
                <button className="border border-[#DCE4E8] rounded-md md:px-4 px-2 md:py-2 py-1 flex items-center gap-2 hover:bg-[#004D49] hover:text-white transition-all duration-300">
                  <Pencil className="md:w-4 md:h-4 w-3 h-3" />
                  <span className="md:text-base text-sm">Edit</span>
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] bg-white">
                <form onSubmit={handleSaveChanges}>
                  <DialogHeader>
                    <DialogTitle className="text-xl leading-[150%] dmSerif text-[#004D49] font-normal">
                      Edit Personal Information
                    </DialogTitle>
                    <DialogDescription>
                      Make changes to your profile here. Click save when you&apos;re
                      done.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-12 items-center ">
                      <Label
                        htmlFor="name"
                        className="col-span-4  flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]"
                      >
                        {personalInfoValue[0]?.label}
                      </Label>
                      <Input
                        id="name"
                        value={personalInfoValue[0]?.value}
                        onChange={(e) => updateValue(1, e.target.value)}
                        className="col-span-8  focus-visible:ring-1 focus-visible:ring-offset-0"
                      />
                    </div>
                    <div className="grid grid-cols-12 items-center">
                      <Label
                        htmlFor="email"
                        className="col-span-4 flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]"
                      >
                        {personalInfoValue[1]?.label}
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={personalInfoValue[1]?.value}
                        onChange={(e) => updateValue(2, e.target.value)}
                        className="col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0"
                      />
                    </div>
                    <div className="grid grid-cols-12 items-center  gap-2">
                      <Label htmlFor="username" className="col-span-4  flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]">
                        {personalInfoValue[2]?.label}
                      </Label>
                      <Input
                        id="username"
                        value={personalInfoValue[2]?.value}
                        onChange={(e) => updateValue(3, e.target.value)}
                        className="col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="submit"
                      className="bg-[#004D49] shadow-none hover:bg-[#004D49]/90 text-white md:w-1/2 md:ml-auto"
                    >
                      Save changes
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
          <div className="space-y-4 ">
            <div className="flex items-start gap-2">
              <Phone size={20} className=" text-gray-700" />
              <div>
                <p className="text-[#1E1E1E] xl:text-lg text-base leading-[100%]">{tempValues[0]?.label}</p>
                <p className="md:text-base text-sm text-[#A4A4A4] leading-[160%]">{tempValues[0]?.value}</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Mail size={20} className=" text-gray-700" />
              <div>
                <p className="text-[#1E1E1E] xl:text-lg text-base leading-[100%]">{tempValues[1]?.label}</p>
                <p className="md:text-base text-sm text-[#A4A4A4] leading-[160%]">{tempValues[1]?.value}</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <User size={20} className=" text-gray-700" />
              <div>
                <p className="text-[#1E1E1E] xl:text-lg text-base leading-[100%]">{tempValues[2]?.label}</p>
                <p className="md:text-base text-sm text-[#A4A4A4] leading-[160%] ">{tempValues[2]?.value} years old</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <SkillComponent coachSkills={coach.skills}  />
        {/* Certifications */}
        <CertificateComponent coachCertifications={coach.certifications} />

        {/* Education */}
        <EducationComponent 
          coachEducation={coach.education} 
            /> 
      </div>
    </div>
  );
};

export default ProfilePage;
