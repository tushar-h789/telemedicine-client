"use client";

import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2 } from "lucide-react";
import {  FieldValues, useForm } from "react-hook-form";
import authApi from "@/src/redux/features/auth/authApi";
import { toast, Toaster } from "sonner";

interface Education extends FieldValues {
  id: number;
  institution: string;
  title: string;
  year: number;
}

// interface Props {
//   oneCoach: any;
//   coachEducation: Education[];
// }

const EducationComponent = ({ oneCoach, isCoach }) => {
  const [educationAddOpen, setEducationAddOpen] = useState(false);
  const [educationData, setEducationData] = useState([]);

  useEffect(() => {
    if (oneCoach?.education) {
      setEducationData(oneCoach?.education);
    }
  }, [oneCoach]);

  const { register, reset, handleSubmit } = useForm();
  const [updateUserInfo] = authApi.useUpdetInfoMutation();

  const handleSubmitForm = async (
    action: "add" | "remove",
    data?: FieldValues
  ) => {
    // const updatedEducation = [...(oneCoach?.education || []), data];
    // setEducationData(updatedEducation);
    let updatedEducation = [];

    const formData = new FormData();

    if (action === "add" && data) {
      if (!data) {
        toast.error("No education data provided.");
        return;
      }
      updatedEducation = [...(educationData || []), data];
      setEducationData(updatedEducation);
    }
    if (action === "remove") {
      if (selectedEducation.length === 0) {
        toast.error("Nothing is selected to remove");
        return;
      }
      updatedEducation = educationData.filter(
        (edu) => !selectedEducation.includes(edu?.title)
      );
      setEducationData(updatedEducation);
      setSelectedEducation([]);
    }

    try {
      formData.append("education", JSON.stringify(updatedEducation));

      const response = await updateUserInfo(formData).unwrap();

      //    const response = await updateUserInfo({
      //   education: updatedEducation, // ✅ send as JSON, cleaner
      // }).unwrap();

      if (response?.success) {
        toast.success(
          action === "add"
            ? "Education added successfully"
            : "Education removed successfully"
        );
      } else {
        toast.error(response?.message?.message || "Update failed");
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong");
    } finally {
      setEducationAddOpen(false);
      reset();
    }
  };

  const [showAllCertifications, setShowAllCertifications] = useState(false);

  // const [educationData, setEducationData] = useState(coachEducation.map((edu) => ({
  //     id: edu.id,
  //     institution: edu.institution,
  //     degree: edu.degree
  // })))

  // const handleCertificateSave = (e: React.FormEvent<HTMLFormElement>) => {
  //     e.preventDefault();
  //     const form = e.target as typeof e.target & {
  //         id: { value: number };
  //         institution: { value: string };
  //         degree: { value: string };
  //     };

  //     setEducationData([...educationData, {
  //         id: educationData.length + 1,
  //         institution: form.institution.value,
  //         degree: form.degree.value
  //     }]);
  //     setIsDialogOpen(false);
  // };

  // const handleRemoveSelectedEducation = () => {
  //     setEducationData((prevEducation: Education[]) => prevEducation.filter((edu: Education) => !selectedEducation.includes(edu.id)));
  //     setSelectedEducation([]);
  // };

  const [selectedEducation, setSelectedEducation] = useState<string[]>([]);

  const toggleSelection = (id: string) => {
    setSelectedEducation(
      (prevSelected) =>
        prevSelected.includes(id)
          ? prevSelected.filter((certId) => certId !== id) // Remove if already selected
          : [...prevSelected, id] // Add if not selected
    );
  };

  return (
    <div className="border border-[#DCE4E8] rounded-[12px] xl:p-6 md:p-4 p-2">
      <div className=" items-center">
        <div className="flex gap-2 justify-between items-center  ">
          <h2 className="lg:text-2xl  md:text-xl text-lg dmSerif leading-[150%] text-[#004D49]">
            Education
          </h2>
          {isCoach && (
            <div className={` gap-2 flex `}>
              <button
                onClick={() => setEducationAddOpen(true)}
                className="border w-full xl:w-auto border-[#DCE4E8] rounded-md xl:px-4 px-2 xl:py-2 py-1 flex items-center gap-2 hover:bg-[#004D49] hover:text-white transition-all duration-300 cursor-pointer"
              >
                <span className="text-center w-full xl:text-base text-sm">
                  Add Education
                </span>
              </button>
              <button
                onClick={() => handleSubmitForm("remove")}
                className={`border border-[#DCE4E8] rounded-md px-4 py-2 hover:bg-[#EB3D4D] hover:text-white transition-all cursor-pointer ${
                  selectedEducation?.length > 0
                    ? "bg-[#EB3D4D]/90 text-white"
                    : "bg-transparent"
                }`}
              >
                <Trash2 className="inline-block w-4 h-4 mr-2" />
                Remove Skill
              </button>
            </div>
          )}
        </div>
        <div className="flex xl:flex-row flex-col gap-2 mt-4">
          <div>
            <Dialog open={educationAddOpen} onOpenChange={setEducationAddOpen}>
              <DialogContent className="sm:max-w-[425px] bg-white ">
                <form
                  onSubmit={handleSubmit((data) =>
                    handleSubmitForm("add", data)
                  )}
                  className="flex flex-col gap-4"
                >
                  <DialogHeader>
                    <DialogTitle className="text-xl leading-[150%] dmSerif text-[#004D49] font-normal">
                      Add Education
                    </DialogTitle>
                  </DialogHeader>

                  <div className="grid grid-cols-12 items-center gap-2 ">
                    <Label
                      htmlFor="title"
                      className="col-span-4 flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]"
                    >
                      Title
                    </Label>
                    <Input
                      id="title"
                      type="text"
                      placeholder="Enter Title"
                      className="col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0 "
                      {...register("title")}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-12 items-center gap-2">
                    <Label
                      htmlFor="institution"
                      className="col-span-4 flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]"
                    >
                      Institution
                    </Label>
                    <Input
                      id="institution"
                      type="text"
                      placeholder="Enter Institution"
                      className="col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0 required"
                      {...register("institution")}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-12 items-center gap-2">
                    <Label
                      htmlFor="year"
                      className="col-span-4 flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]"
                    >
                      Year
                    </Label>
                    <Input
                      id="year"
                      type="number"
                      placeholder="Enter Passing Year"
                      className="col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0"
                      {...register("year")}
                      required
                    />
                  </div>
                  <DialogFooter>
                    <Button
                      type="submit"
                      className="bg-[#004D49] shadow-none hover:bg-[#004D49]/90 text-white md:w-1/2 md:ml-auto cursor-pointer"
                    >
                      Save changes
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div></div>
        </div>
      </div>

      {!showAllCertifications ? (
        <div className="flex flex-col gap-2">
          {educationData?.slice(0, 2).map((edu: Education, index: number) => (
            <div
              key={index}
              onClick={() => toggleSelection(edu?.title)}
              className={`cursor-pointer px-4 py-2 text-sm transition-colors duration-200 flex items-start  group  gap-2 p-2 rounded-lg 
        ${
          selectedEducation.includes(edu?.title)
            ? "bg-[#004D49] text-white"
            : "bg-gray-100 text-gray-800 hover:bg-[#004D49]/80 hover:text-white"
        }`}
            >
              <span>
                {" "}
                <EducationSvg
                  className={
                    selectedEducation.includes(edu?.title) ? "white" : "black"
                  }
                />{" "}
              </span>
              <div>
                <p className="xl:text-lg  text-base  leading-[100%] ">
                  {edu.institution}
                </p>
                <p
                  className={` ${
                    selectedEducation.includes(edu?.title)
                      ? "text-white"
                      : "text-[#A4A4A4]"
                  } md:text-base text-sm  leading-[160%] flex gap-10`}
                >
                  <span>{edu?.title} </span>
                  <span> Passing year: {edu?.year}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className=" max-h-[200px] overflow-y-auto flex flex-col gap-2 ">
          {educationData.map((edu: Education, index: number) => (
            <div
              key={index}
              onClick={() => toggleSelection(edu?.title)}
              className={`cursor-pointer px-4 py-2 text-sm transition-colors duration-200 flex items-start  group  gap-2 p-2 rounded-lg 
        ${
          selectedEducation.includes(edu?.title)
            ? "bg-[#004D49] text-white"
            : "bg-gray-100 text-gray-800 hover:bg-[#004D49]/80 hover:text-white"
        }`}
            >
              <span>
                {" "}
                <EducationSvg
                  className={
                    selectedEducation.includes(edu?.title) ? "white" : "black"
                  }
                />{" "}
              </span>
              <div>
                <p className="xl:text-lg  text-base  leading-[100%] ">
                  {edu.institution}
                </p>
                <p
                  className={` ${
                    selectedEducation.includes(edu?.title)
                      ? "text-white"
                      : "text-[#A4A4A4]"
                  } md:text-base text-sm  leading-[160%] flex gap-10`}
                >
                  <span>{edu?.title} </span>
                  <span> Passing year: {edu?.year}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      <button
        onClick={() => setShowAllCertifications(!showAllCertifications)}
        className={`border border-[#DCE4E8] rounded-md px-6 py-2 mt-1 text-center cursor-pointer ${
          educationData.length > 2 ? "block" : "hidden"
        }`}
      >
        {showAllCertifications ? "See Less" : "See All"}
      </button>
      <Toaster position="top-right" richColors />
    </div>
  );
};

export default EducationComponent;

const EducationSvg = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className=""
    >
      <path
        d="M21.75 9.696C21.75 8.659 21.2059 7.74293 20.2959 7.24593L13.824 3.71492C12.683 3.09292 11.32 3.09192 10.176 3.71492L3.7041 7.24593C2.7941 7.74293 2.25 8.659 2.25 9.696C2.25 10.733 2.7941 11.649 3.7041 12.146L5.25 12.989V16.6989C5.25 17.6549 5.74004 18.533 6.56104 19.05C8.36603 20.185 10.183 20.753 12 20.753C13.817 20.753 15.635 20.186 17.439 19.05C18.259 18.534 18.75 17.6549 18.75 16.6989V12.989L20.25 12.171V16C20.25 16.414 20.586 16.75 21 16.75C21.414 16.75 21.75 16.414 21.75 16V9.99996C21.75 9.95796 21.7321 9.91996 21.7261 9.87996C21.7301 9.81696 21.75 9.76 21.75 9.696ZM17.25 16.6989C17.25 17.1289 17.0171 17.544 16.6411 17.78C13.5191 19.743 10.4841 19.744 7.36011 17.78C6.98411 17.544 6.75098 17.1289 6.75098 16.6989V13.807L10.177 15.676C10.748 15.988 11.374 16.144 12.001 16.144C12.628 16.144 13.254 15.988 13.825 15.676L17.251 13.807V16.6989H17.25ZM19.5769 10.8299L13.105 14.3609C12.414 14.7389 11.585 14.7389 10.894 14.3609L4.42212 10.8299C4.00012 10.5999 3.74902 10.177 3.74902 9.69698C3.74902 9.21698 4.00012 8.79392 4.42212 8.56392L10.894 5.03292C11.24 4.84492 11.62 4.74996 11.999 4.74996C12.378 4.74996 12.759 4.84492 13.104 5.03292L19.5759 8.56392C19.9979 8.79392 20.249 9.21698 20.249 9.69698C20.249 10.177 19.9989 10.5999 19.5769 10.8299Z"
        fill={className}
      />
    </svg>
  );
};
