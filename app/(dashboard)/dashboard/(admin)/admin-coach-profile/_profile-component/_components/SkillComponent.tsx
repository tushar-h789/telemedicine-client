'use client'

import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';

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

interface Skill {
  id: number;
  name: string;
}

const SkillComponent = ({ coachSkills }: { coachSkills: Skill[] }) => {


    const [skills, setSkills] = useState<string[]>(coachSkills.map((skill: Skill) => skill.name));
    const [skillOpen, setSkillOpen] = useState(false); //for modal
    const [skillInputs, setSkillInputs] = useState<string[]>(['']); //for input
    const [showAllSkills, setShowAllSkills] = useState(true); //for see all skills

    // Add state for selected skills if not already added
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]); //for selected skills


    const handleSkillInputChange = (index: number, value: string) => {
        setSkillInputs(prev => prev.map((input, i) => i === index ? value : input));
    };

    const addMoreSkillInputs = (e: React.MouseEvent) => {
        e.preventDefault();
        setSkillInputs(prev => [...prev, '']);
    };

    const handleSkillSave = (e: React.FormEvent) => {
        e.preventDefault();
        const validSkills = skillInputs.filter(skill => skill.trim() !== '');
        setSkills(prevSkills => [...prevSkills, ...validSkills]);
        setSkillInputs(['']);
        setSkillOpen(false);
    };

    // Update the toggle function to properly handle multiple selections
    const toggleSkillSelection = (skill: string) => {
        setSelectedSkills(prev => {
            if (prev.includes(skill)) {
                // Remove the skill if it's already selected
                return prev.filter(s => s !== skill);
            } else {
                // Add the skill while keeping existing selections
                return [...prev, skill];
            }
        });
    };


    const handleRemoveSelectedSkills = () => {
        setSkills(prevSkills => prevSkills.filter(skill => !selectedSkills.includes(skill)));
        setSelectedSkills([]);
    };

    return (
        <div className="border border-[#DCE4E8] rounded-[12px] xl:p-6 md:p-4 p-2 max-h-[300px] overflow-y-auto">
            <div className='flex gap-2 justify-between items-center mb-4'>
                <div>
                    <h2 className="xl:text-2xl lg:text-[19px] md:text-xl text-base leading-[150%] dmSerif text-[#004D49] ">Skill And Expertise</h2>
                </div>
                <div className='flex xl:flex-row flex-col gap-2'>
                    <div >
                        <Dialog open={skillOpen} onOpenChange={setSkillOpen}>
                            <DialogTrigger asChild>
                                <button className='border w-full xl:w-auto border-[#DCE4E8] rounded-md xl:px-4 px-2 xl:py-2 py-1 flex items-center gap-2 hover:bg-[#004D49] hover:text-white transition-all duration-300 '><span className='text-center w-full xl:text-base text-sm'>Add skill</span></button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px] bg-white">
                                <form onSubmit={handleSkillSave}>
                                    <DialogHeader>
                                        <DialogTitle className="text-xl leading-[150%] dmSerif text-[#004D49] font-normal">Skills and Expertise</DialogTitle>
                                        <DialogDescription>
                                            Add your skills and expertise here.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        {skillInputs.map((skill, index) => (
                                            <div key={index} className="grid grid-cols-12 items-center">
                                                <Label
                                                    htmlFor={`skill-${index}`}
                                                    className="col-span-4 flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]"
                                                >
                                                    {index === 0 ? 'Add Skill' : ''}
                                                </Label>
                                                <Input
                                                    id={`skill-${index}`}
                                                    value={skill}
                                                    onChange={(e) => handleSkillInputChange(index, e.target.value)}
                                                    className="col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0"
                                                    placeholder="Enter skill"
                                                />
                                            </div>
                                        ))}
                                        <button
                                            onClick={addMoreSkillInputs}
                                            className='text-sm w-1/3 ml-auto text-[#004D49] bg-[#DCE4E8] rounded-md px-4 py-2'
                                        >
                                            Add more
                                        </button>
                                    </div>
                                    <DialogFooter>
                                        <Button type="submit" className="bg-[#004D49] shadow-none hover:bg-[#004D49]/90 text-white md:w-1/2 md:ml-auto">
                                            Save changes
                                        </Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>  
                    </div>
                    {/* Remove skill button */}
                    <div>
                        <button
                            onClick={handleRemoveSelectedSkills}
                            className={`
                                border border-[#DCE4E8] w-full xl:w-auto rounded-md xl:px-4 px-2 xl:py-2 py-1 
                                cursor-pointer flex items-center gap-2  
                                hover:bg-[#EB3D4D] hover:text-white xl:text-base text-sm
                                transition-all duration-300 
                                ${selectedSkills.length === 0 ? '' : ' bg-[#EB3D4D] text-white'}
                                `}
                        >
                            <Trash2 className="md:w-4 md:h-4 w-3 h-3" />
                            <span className='lg:text-base text-sm'>Remove skill</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className={` ${showAllSkills ? 'flex flex-wrap gap-2 mb-4' : 'hidden'}`}>
                {skills.slice(0, 10).map((skill, index) => (
                    <span
                        key={index}
                        tabIndex={0}
                        onClick={() => toggleSkillSelection(skill)}
                        className={`
                  bg-gray-100 text-gray-800 
                  hover:bg-[#004D49] hover:text-white 
                  focus:ring-1 focus:ring-[#004D49] focus:ring-offset-2 
                  rounded-full px-4 py-2 cursor-pointer outline-none 
                  transition-colors duration-200 xl:text-base text-sm
                  ${selectedSkills.includes(skill) ? 'bg-red-500/30 text-white' : ''}
                `}
                    >
                        {skill}
                    </span>
                ))}
                {skills.length > 10 && (
                    <span className="bg-gray-100 text-gray-800  rounded-full px-4 py-2">
                        {skills.length - 10}+
                    </span>
                )}
            </div>
            <div className={` ${showAllSkills ? 'hidden' : 'flex flex-wrap gap-2 mb-4'}`}>
                {skills.map((skill, index) => (
                    <span
                        key={index}
                        tabIndex={0}
                        onClick={() => toggleSkillSelection(skill)}
                        className={`
                 bg-gray-100 text-gray-800 
                 hover:bg-[#004D49] hover:text-white 
                 focus:ring-2 focus:ring-[#004D49] focus:ring-offset-2 
                 rounded-full px-4 py-2 cursor-pointer outline-none 
                 transition-colors duration-200
                 ${selectedSkills.includes(skill) ? 'bg-red-500/30 text-white' : ''}
               `}
                    >
                        {skill}
                    </span>
                ))}
            </div>

            <button onClick={() => setShowAllSkills(!showAllSkills)} className={`border border-[#DCE4E8] rounded-md px-6 py-2 text-center ${skills.length > 10 ? 'block' : 'hidden'}`}>
                {showAllSkills ? 'See All' : 'See Less'}
            </button>
        </div>

    );
};

export default SkillComponent;