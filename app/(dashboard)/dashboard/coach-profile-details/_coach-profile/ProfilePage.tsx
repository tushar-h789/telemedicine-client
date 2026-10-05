// CoachProfile.tsx
"use client";

import React from "react";
import Image from "next/image";
import {
  Star,
  Phone,
  Mail,
  User,
  Pencil,
} from "lucide-react";
import { useState } from "react";

import SkillComponent from "./_components/SkillComponent";
import CertificateComponent from "./_components/CertificateComponent";
import EducationComponent from "./_components/EducationComponent";
import authApi from "@/src/redux/features/auth/authApi";
import { useGetOneCoachQuery } from "@/src/redux/api/allCoachApi";
import { useParams } from "next/navigation";
import ProfileUpdateDialog from "./profile-update-dialog";
import CoachApproveModal from "../../_components/_dashboard/_coach-application/CoachApproveModal";

// interface Skill {
//   id: number;
//   name: string;
// }

// interface Certification {
//   id: number;
//   title: string;
//   institution: string;
//   year: string;
// }

// interface Education {
//   id: number;
//   institution: string;
//   degree: string;
// }

// interface CoachData {
//   name: string;
//   title: string;
//   location: string;
//   hours: string;
//   isTopRated: boolean;
//   about: string;
//   profileImage: StaticImageData | string;
//   personalInfo: {
//     phone: string;
//     email: string;
//     age: number;
//   };
//   skills: Skill[];
//   certifications: Certification[];
//   education: Education[];
// }

const ProfilePage = () => {
  const [personalInfoOpen, setPersonalInfoOpen] = useState(false);
  // const [personalInfo, setPersonalInfo] = useState(null);

  const { id } = useParams();
  const { data: oneCoach, refetch } = useGetOneCoachQuery(id);
  const { data: userData } = authApi.useMeQuery(undefined);
  const isCoach = userData?.data?.type === "coach";

  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  // React.useEffect(() => {
  //   setPersonalInfo(oneCoach);
  // }, [oneCoach]);

  // const [tempValues, setTempValues] =
  //   useState<PersonalInfo[]>(personalInfoValue);

  // const updateValue = (id: number, newValue: string | number) => {
  //   setPersonalInfoValue((prev) =>
  //     prev.map((item) =>
  //       item.id === id ? { ...item, value: typeof item.value === 'number' ? Number(newValue) : String(newValue) } : item
  //     )
  //   );
  // };

  // const handleSaveChanges = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   const emailInput = document.getElementById('email') as HTMLInputElement;

  //   if (emailInput.checkValidity()) {
  //     setTempValues(personalInfoValue);
  //     setPersonalInfoOpen(false);
  //   }
  // };

    const [dialogState, setDialogState] = useState<{
      type: "approve" | "cancel" | null;
      id: string | null;
    }>({ type: null, id: null });

console.log(oneCoach?.approved_at,"djlljfdlf jklflkjfjlkaf fjkljlfajkl")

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
          <div className=" rounded-full w-[126px] h-[126px] overflow-hidden">
            <Image
              src={`${imageUrl}/storage/avatar/${oneCoach?.avatar}`}
              alt={oneCoach?.name || "Profile picture"}
              className="w-full h-full object-cover"
              width={100}
              height={100}
            />
          </div>
        </div>

        <div className="w-full">
          <div className="flex  w-full gap-2 justify-between items-start">
            <div className="w-full sm:w-auto">
              <div className="flex items-center  gap-3">
                <h2 className=" md:text-xl sm:text-lg text-base text-[#004D49] font-semibold leading-[150%]">
                  {oneCoach?.name}
                </h2>
                <div className="flex items-center gap-1 ">
                  <Star
                    className="md:w-4 md:h-4 w-3 h-3 text-yellow-400"
                    fill="gold"
                  />
                  <span className="font-medium text-[#06000F] leading-[160%] md:text-base sm:text-sm text-xs">
                    Top Rated
                  </span>
                </div>
              </div>
              <p className="text-[#A4A4A4] md:text-base sm:text-sm text-xs">
                Service: {oneCoach?.categories[0]}
              </p>
              <p className="text-[#A4A4A4] md:text-base sm:text-sm text-xs">
                Language: {oneCoach?.language?.join(", ")}
              </p>

              <div className="flex flex-wrap md:gap-6 gap-2 mt-2">
                <div className="flex items-center gap-1 text-[#4A4A4A]">
                  {/* <MapPin className="md:w-4 md:h-4 w-3 h-3" /> */}
                  <span className="md:text-base sm:text-sm text-xs">
                    Location: {oneCoach?.country}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[#4A4A4A]">
                  {/* <Clock className="md:w-4 md:h-4 w-3 h-3" />
                  <span className="md:text-base sm:text-sm text-xs">{coach.hours}</span> */}
                </div>
              </div>
            </div>

            <div className="flex w-full sm:w-auto md:flex-row flex-col gap-2">
              {/* <button className="border md:text-base sm:text-sm text-xs border-[#DCE4E8] rounded-md md:px-4 px-2 md:py-2 py-2 flex items-center gap-2">
                <Eye className="md:w-4 md:h-4 w-3 h-3" />
                <span>Preview</span>
              </button> */}
              {/* <button className="border md:text-base sm:text-sm text-xs border-[#EB3D4D]  rounded-md md:px-4 px-2 md:py-2 py-2 flex items-center gap-2 text-red-500">
                <Trash2 className="md:w-4 md:h-4 w-3 h-3" />
                <span>Remove Account</span>
              </button> */}

              {isCoach && (
                <button
                  onClick={() => setPersonalInfoOpen(!personalInfoOpen)}
                  className={`border cursor-pointer flex border-[#DCE4E8] rounded-md md:px-4 px-2 md:py-2 py-1  items-center gap-2 hover:bg-[#004D49] hover:text-white transition-all duration-300  `}
                >
                  <Pencil className="md:w-4 md:h-4 w-3 h-3" />
                  <span className="md:text-base text-sm">Edit</span>
                </button>
              )}
            </div>
          </div>
          <ProfileUpdateDialog
            setPersonalInfoOpen={setPersonalInfoOpen}
            personalInfoOpen={personalInfoOpen}
            oneCoach={oneCoach}
            refetch={refetch}
          />
        </div>
      </div>

      {/* About Section */}
      <div className="p-6">
        <h2 className="lg:text-2xl md:text-xl text-lg leading-[150%] dmSerif text-[#004D49]  mb-4">
          About Me
        </h2>
        <p className="text-[#58545E] leading-[160%] md:text-base text-sm  font-normal inter">
          {oneCoach?.bio}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:gap-6 md:gap-3 gap-2 mt-6">
        {/* Personal Information */}
        <div className="border border-[#DCE4E8] rounded-[12px]  md:p-4 p-2 xl:p-6">
          <div className="flex justify-between items-center">
            <h2 className="xl:text-2xl md:text-xl text-lg leading-[150%] dmSerif text-[#004D49] mb-4">
              Personal Information
            </h2>
          </div>
          <div className="space-y-4 ">
            <div className="flex items-start gap-2">
              <Phone size={16} className=" text-gray-700" />
              <div>
                <p className="text-[#1e1e1ecc] font-semibold md:text-base text-xs leading-[100%]">
                  Phone Number
                </p>
                <p className="md:text-base text-sm text-[#A4A4A4] leading-[160%]">
                  {oneCoach?.phone_number}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Mail size={16} className=" text-gray-700" />
              <div>
                <p className="text-[#1e1e1ecc] font-semibold md:text-base text-xs leading-[100%]">
                  Email Address
                </p>
                <p className="md:text-base text-sm text-[#A4A4A4] leading-[160%]">
                  {oneCoach?.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <User size={16} className=" text-gray-700" />
              <div>
                <p className="text-[#1e1e1ecc] font-semibold md:text-base text-xs leading-[100%]">
                  Age
                </p>
                <p className="md:text-base text-sm text-[#A4A4A4] leading-[160%] ">
                  {oneCoach?.age} years old
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <SkillComponent oneCoach={oneCoach} isCoach={isCoach} />
        {/* Certifications */}
        <CertificateComponent isCoach={isCoach} />

        {/* Education */}
        <EducationComponent oneCoach={oneCoach} isCoach={isCoach} />
      </div>
      <div className="flex gap-4 mt-4 w-full">
        {userData?.data?.type ==="admin" && (
        <div className=" flex justify-end ml-auto gap-4">
          {(oneCoach?.approved_at === "approved" || oneCoach?.approved_at === "pending") && (
          <button
            onClick={() => setDialogState({ type: "cancel", id: oneCoach?.id })}
            className="w-full border border-[#EB3D4D] text-[#EB3D4D] hover:bg-[#EB3D4D] hover:text-white inter leading-[160%] font-[500] py-[10px] px-6 rounded-[6px] transition-all cursor-pointer"
          >
            {oneCoach?.approved_at === "pending" ? "Reject":"Block The User To Create New Schedule"}
             
          </button>
          )}
          {(oneCoach?.approved_at === "rejected" || oneCoach?.approved_at === "pending") && (
          <button
            onClick={() => setDialogState({ type: "approve", id: oneCoach?.id })}
            className="w-full border-[#004D49] border text-[#004D49] hover:bg-[#004D49] hover:text-white inter leading-[160%] font-[500] py-[10px] px-6 rounded-[6px] transition-all cursor-pointer"
          >
            {oneCoach?.approved_at === "pending" ? "Approve":"Approve The User"}
            
          </button>
          )}
          <CoachApproveModal dialogState={dialogState} setDialogState={setDialogState} coach={oneCoach} refetch = {refetch} />
        </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
