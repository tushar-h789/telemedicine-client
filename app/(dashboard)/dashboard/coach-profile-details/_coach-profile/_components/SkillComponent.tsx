"use client";

import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import authApi from "@/src/redux/features/auth/authApi";
import { toast } from "sonner";
import { useForm } from "react-hook-form";

interface Skill {
  id: number;
  name: string;
}

const SkillComponent = ({ oneCoach, isCoach }) => {
  const [addSkillModal, setAddSkillModal] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);

  useEffect(() => {
    if (oneCoach?.skills) {
      setSkills(oneCoach?.skills?.map((skill: Skill) => skill));
    }
  }, [oneCoach]); //useEffect use so that local state is updated automatically

  const [skillInputs, setSkillInputs] = useState<string[]>([""]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [showAllSkills, setShowAllSkills] = useState(true);

  const [updateUserInfo] = authApi.useUpdetInfoMutation();
  const { handleSubmit, reset } = useForm();

  const handleUpdateSkills = async (action: "add" | "remove") => {
    let updatedSkills: string[] = [];

    if (action === "add") {
      const validSkills = skillInputs.filter((skill) => skill.trim() !== "");
      updatedSkills = [...skills, ...validSkills];

      // Reset form states
      setSkills(updatedSkills);
      setSkillInputs([""]);
      setAddSkillModal(false);
      // clear react-hook-form inputs
    }

    if (action === "remove") {
      if (selectedSkills.length === 0) {
        toast.error("Nothing is selected to remove");
        return;
      }
      updatedSkills = skills.filter((skill) => !selectedSkills.includes(skill));
      setSkills(updatedSkills);
      setSelectedSkills([]);
    }

    //     const formData = new FormData();
    //   updatedSkills.forEach((skill) => {
    //     formData.append("skills", skill);
    //   });

    // when i send formData its working add and remove both, but when skills length under 2 its showing an error that skills must be an array.
    // The error has come because when i send the data skills = ["yoga","Breathing"] and more its set the backend like this { "skills": ["Yoga", "Breathing"] }
    // but when i set the only one item like updatedSkills = ["Yoga"] Then your loop runs: formData.append("skills", "Yoga"); backend gets { "skills": "Yoga" } // Not an array thats why validation fails and i get skills must be an array

    try {
      const response = await updateUserInfo({ skills: updatedSkills }).unwrap();
      if (response?.success) {
        toast.success(
          action === "add"
            ? "Skills added successfully"
            : "Selected skills removed"
        );
        // Optional: await refetch();
      } else {
        toast.error(response?.message?.message || "Update failed");
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong");
    } finally {
      handleCancelButton();
    }
  };

  ///when input value is change automatically it sets to the skillinput
  const handleSkillInputChange = (index: number, value: string) => {
    setSkillInputs((prev) =>
      prev.map((input, i) => (i === index ? value : input))
    );
  };

  //add more skill button
  const addMoreSkillInputs = (e: React.MouseEvent) => {
    e.preventDefault();
    setSkillInputs((prev) => [...prev, ""]);
  };

  //to multiple selection
  const toggleSkillSelection = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleCancelButton = () => {
    reset();
    setAddSkillModal(false);
  };


  return (
    <div className="border border-[#DCE4E8] rounded-[12px] xl:p-6 md:p-4 p-2 max-h-[300px] overflow-y-auto">
      <div className="flex gap-2 justify-between items-center mb-4">
        <h2 className="xl:text-2xl lg:text-[19px] md:text-xl text-base leading-[150%] dmSerif text-[#004D49]">
          Skill And Expertise
        </h2>

        <div className="flex xl:flex-row flex-col gap-2">
          {/* Add Skill Button */}
          <Dialog open={addSkillModal} onOpenChange={setAddSkillModal}>
            <DialogContent className="sm:max-w-[425px] bg-white">
              <form onSubmit={handleSubmit(() => handleUpdateSkills("add"))}>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-medium text-[#004D49] dmSerif">
                    Skills and Expertise
                  </DialogTitle>
                  <DialogDescription>
                    Add your skills and expertise here.
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                  {skillInputs.map((skill, index) => (
                    <div
                      key={index}
                      className="grid gap-5 grid-cols-12 items-center"
                    >
                      <Label
                        htmlFor="skills"
                        className="col-span-4 flex justify-end text-lg dmSerif text-[#A4A4A4]"
                      >
                        {index === 0 ? "Add Skill" : ""}
                      </Label>
                      <Input
                        id={`skill-${index}`}
                        value={skill}
                        onChange={(e) =>
                          handleSkillInputChange(index, e.target.value)
                        }
                        className="col-span-8"
                        placeholder="Enter skill"
                      />
                    </div>
                  ))}

                  <button
                    onClick={addMoreSkillInputs}
                    className="text-base w-1/3 ml-auto text-[#004D49] bg-[#DCE4E8]/70 hover:bg-[#DCE4E8] rounded-md px-4 py-2 cursor-pointer"
                  >
                    Add more
                  </button>
                </div>

                <DialogFooter className="flex justify-end gap-2">
                  <Button
                    onClick={handleCancelButton}
                    className="bg-red-400 text-base text-white  cursor-pointer hover:bg-red-500"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[#004D49]/90 text-base text-white  cursor-pointer hover:bg-[#004D49]"
                  >
                    Save Changes
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          {isCoach && (
            <div className={`flex gap-2 `}>
              <button
                onClick={() => setAddSkillModal(true)}
                className="border border-[#DCE4E8] rounded-md px-4 py-2 hover:bg-[#004D49] hover:text-white transition-all cursor-pointer"
              >
                Add Skill
              </button>
              {/* Remove Skill Button */}
              <button
                onClick={() => handleUpdateSkills("remove")}
                className={`border border-[#DCE4E8] rounded-md px-4 py-2 hover:bg-[#EB3D4D] hover:text-white transition-all cursor-pointer ${
                  selectedSkills?.length > 0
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
      </div>

      {/* Skill Display (Top 10 with selection) */}
      <div
        className={`flex flex-wrap gap-2 mb-4 ${showAllSkills ? "" : "hidden"}`}
      >
        {skills.slice(0, 10).map((skill, index) => (
          <span
            key={index}
            onClick={() => toggleSkillSelection(skill)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm transition-colors duration-200
        ${
          selectedSkills.includes(skill)
            ? "bg-[#004D49] text-white"
            : "bg-gray-100 text-gray-800 hover:bg-[#004D49]/80 hover:text-white"
        }`}
          >
            {skill}
          </span>
        ))}
        {skills.length > 10 && (
          <span className="bg-gray-100 text-gray-800 rounded-full px-4 py-2">
            {skills.length - 10}+
          </span>
        )}
      </div>

      {/* All Skill Display */}
      <div
        className={`flex flex-wrap gap-2 mb-4 ${showAllSkills ? "hidden" : ""}`}
      >
        {skills.map((skill, index) => (
          <span
            key={index}
            onClick={() => toggleSkillSelection(skill)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm transition-colors duration-200
        ${
          selectedSkills.includes(skill)
            ? "bg-[#004D49] text-white"
            : "bg-gray-100 text-gray-800 hover:bg-[#004D49] hover:text-white"
        }`}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Toggle Skills */}
      {skills.length > 10 && (
        <button
          onClick={() => setShowAllSkills(!showAllSkills)}
          className="border border-[#DCE4E8] rounded-md px-6 py-2 text-center"
        >
          {showAllSkills ? "See All" : "See Less"}
        </button>
      )}
    </div>
  );
};

export default SkillComponent;
