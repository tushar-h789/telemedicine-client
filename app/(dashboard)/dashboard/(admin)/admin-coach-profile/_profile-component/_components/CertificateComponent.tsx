'use client'
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Trash2 } from 'lucide-react';

interface Certificate {
    id: number;
    title: string;
    institution: string;
    year: string;
  }
  


const CertificateComponent = ({ coachCertifications }: { coachCertifications: Certificate[] }) => {
    const [showAllCertifications, setShowAllCertifications] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const [certiFicateData, setCertiFicateData] = useState(coachCertifications.map((cert: Certificate) => ({
        id: cert.id,
        title: cert.title,
        institution: cert.institution,
        year: cert.year
    })))    

    const handleCertificateSave = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.target as typeof e.target & {
            title: { value: string };
            institution: { value: string };
            year: { value: string };
        };
        
        setCertiFicateData([...certiFicateData, {
            id: certiFicateData.length + 1,
            title: form.title.value,
            institution: form.institution.value,
            year: form.year.value
        }]);
        setIsDialogOpen(false);
    };


 const [selectedCertificates, setSelectedCertificates] = useState<number[]>([]);

 const toggleSelection = (id: number) => {
   setSelectedCertificates((prevSelected) =>
     prevSelected.includes(id)
       ? prevSelected.filter((certId) => certId !== id) // Remove if already selected
       : [...prevSelected, id] // Add if not selected
   );
 };

 const handleRemoveSelectedCertificates = () => {
    setCertiFicateData(prevCertificates => prevCertificates.filter(cert => !selectedCertificates.includes(cert.id)));
    setSelectedCertificates([]);
 };

    return (
        <div className="border border-[#DCE4E8] rounded-[12px] xl:p-6 md:p-4 p-2">
            <div className='flex justify-between items-center'>
                <h2 className="lg:text-2xl md:text-xl text-lg dmSerif leading-[150%] text-[#004D49] mb-4">Certifications</h2>
                <div className='flex xl:flex-row flex-col gap-2'>
                    <Dialog   open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <button onClick={() => setIsDialogOpen(true)} className='border w-full xl:w-auto border-[#DCE4E8] rounded-md xl:px-4 px-2 xl:py-2 py-1 flex items-center gap-2 hover:bg-[#004D49] hover:text-white transition-all duration-300 '><span className='text-center w-full xl:text-base text-sm'>Add skill</span></button>
                        </DialogTrigger>
                        <DialogContent className='sm:max-w-[425px] bg-white '>
                            <form onSubmit={handleCertificateSave} className='flex flex-col gap-4'>
                            <DialogHeader>
                                <DialogTitle className='text-xl leading-[150%] dmSerif text-[#004D49] font-normal'>Add Certificate</DialogTitle>
                            </DialogHeader>

                            <div className='grid grid-cols-12 items-center gap-2 '>
                                <Label htmlFor='title' className='col-span-4 flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]'>Title</Label>
                                <Input  id='title' type='text' placeholder='Enter Certificate Title' className='col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0 ' required />
                            </div>
                            <div className='grid grid-cols-12 items-center gap-2'>
                                <Label htmlFor='institution' className='col-span-4 flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]'>Institution</Label>
                                <Input id='institution' type='text' placeholder='Enter Institution' className='col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0 required' required />
                            </div>
                            <div className='grid grid-cols-12 items-center gap-2'>
                                <Label htmlFor='year' className='col-span-4 flex md:justify-end mr-4 items-center text-sm leading-[150%] text-[#A4A4A4]'>Year</Label>
                               <Input id='year' type='number' placeholder='Enter Year' className='col-span-8 focus-visible:ring-1 focus-visible:ring-offset-0' required />
                            </div>
                        <DialogFooter>
                                        <Button type="submit" className="bg-[#004D49] shadow-none hover:bg-[#004D49]/90 text-white md:w-1/2 md:ml-auto">
                                            Save changes
                                        </Button>
                        </DialogFooter>
                        </form>
                        </DialogContent>
                    </Dialog>

                    <div>
                     <button onClick={handleRemoveSelectedCertificates} className='border border-[#DCE4E8] w-full xl:w-auto rounded-md xl:px-4 px-2 xl:py-2 py-1 
                                cursor-pointer flex items-center gap-2  
                                    hover:bg-[#EB3D4D] hover:text-white xl:text-base text-sm
                                    transition-all duration-300 ' >
                            <Trash2 className="md:w-4 md:h-4 w-3 h-3" />
                            <span className='lg:text-base text-sm'>Remove Certificate</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="md:space-y-4 mt-4 md:mt-0 mb-4 overflow-y-auto max-h-[150px]">
                {!showAllCertifications ? certiFicateData.slice(0,2).map((cert, index) => (
                    <div  onClick={() => toggleSelection(cert.id)} key={index}  className={`flex items-start group hover:bg-[#DCE4E8] hover:text-white gap-2 p-2 rounded-lg cursor-pointer ${
                        selectedCertificates.includes(cert.id) ? "bg-[#EB3D4D]/20" : ""
                      }`}>
                        <span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" className='text-red-200'>
                                <path d="M12.6154 0H3.38462C1.20205 0 0 1.20205 0 3.38462V12.6154C0 14.7979 1.20205 16 3.38462 16H12.6154C14.7979 16 16 14.7979 16 12.6154V3.38462C16 1.20205 14.7979 0 12.6154 0ZM14.7692 12.6154C14.7692 14.1251 14.1251 14.7692 12.6154 14.7692H3.38462C1.87487 14.7692 1.23077 14.1251 1.23077 12.6154V3.38462C1.23077 1.87487 1.87487 1.23077 3.38462 1.23077H12.6154C14.1251 1.23077 14.7692 1.87487 14.7692 3.38462V12.6154ZM12.3077 5.94872C12.3077 6.28841 12.032 6.5641 11.6923 6.5641H8.41026C8.07056 6.5641 7.79487 6.28841 7.79487 5.94872C7.79487 5.60903 8.07056 5.33333 8.41026 5.33333H11.6923C12.032 5.33333 12.3077 5.60903 12.3077 5.94872ZM12.3077 10.0513C12.3077 10.391 12.032 10.6667 11.6923 10.6667H8.41026C8.07056 10.6667 7.79487 10.391 7.79487 10.0513C7.79487 9.71159 8.07056 9.4359 8.41026 9.4359H11.6923C12.032 9.4359 12.3077 9.71159 12.3077 10.0513ZM6.38361 4.96655C6.62402 5.20696 6.62402 5.59673 6.38361 5.83714L5.28986 6.93089C5.17007 7.05068 5.01251 7.11138 4.85497 7.11138C4.69825 7.11138 4.53987 7.05149 4.42007 6.93169L3.8728 6.38442C3.63239 6.144 3.63239 5.75423 3.8728 5.51382C4.11321 5.27423 4.50216 5.27341 4.74339 5.51382L4.85577 5.62625L5.51462 4.9674C5.75421 4.72617 6.1432 4.72614 6.38361 4.96655ZM6.38361 9.06911C6.62402 9.30952 6.62402 9.69929 6.38361 9.9397L5.28986 11.0335C5.17007 11.1532 5.01251 11.2139 4.85497 11.2139C4.69825 11.2139 4.53987 11.154 4.42007 11.0343L3.8728 10.487C3.63239 10.2466 3.63239 9.8568 3.8728 9.61639C4.11321 9.3768 4.50216 9.37598 4.74339 9.61639L4.85577 9.72882L5.51462 9.06996C5.75421 8.82873 6.1432 8.8287 6.38361 9.06911Z"  />
                            </svg>
                        </span>
                        <div>
                            <p className="xl:text-lg  text-base text-[#1E1E1E]  leading-[100%] ">{cert.title}</p>
                            <p className="text-[#A4A4A4] md:text-base text-sm  leading-[160%]">{cert.institution} {cert.year}</p>
                        </div>
                    </div>
                )) :  certiFicateData.map((cert, index) => (
                    <div key={index} onClick={() => toggleSelection(cert.id)} className={`flex items-start group hover:bg-[#DCE4E8] hover:text-white gap-2 p-2 rounded-lg cursor-pointer ${
                        selectedCertificates.includes(cert.id) ? "bg-[#EB3D4D]/20" : ""
                      }`}>
                        <span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M12.6154 0H3.38462C1.20205 0 0 1.20205 0 3.38462V12.6154C0 14.7979 1.20205 16 3.38462 16H12.6154C14.7979 16 16 14.7979 16 12.6154V3.38462C16 1.20205 14.7979 0 12.6154 0ZM14.7692 12.6154C14.7692 14.1251 14.1251 14.7692 12.6154 14.7692H3.38462C1.87487 14.7692 1.23077 14.1251 1.23077 12.6154V3.38462C1.23077 1.87487 1.87487 1.23077 3.38462 1.23077H12.6154C14.1251 1.23077 14.7692 1.87487 14.7692 3.38462V12.6154ZM12.3077 5.94872C12.3077 6.28841 12.032 6.5641 11.6923 6.5641H8.41026C8.07056 6.5641 7.79487 6.28841 7.79487 5.94872C7.79487 5.60903 8.07056 5.33333 8.41026 5.33333H11.6923C12.032 5.33333 12.3077 5.60903 12.3077 5.94872ZM12.3077 10.0513C12.3077 10.391 12.032 10.6667 11.6923 10.6667H8.41026C8.07056 10.6667 7.79487 10.391 7.79487 10.0513C7.79487 9.71159 8.07056 9.4359 8.41026 9.4359H11.6923C12.032 9.4359 12.3077 9.71159 12.3077 10.0513ZM6.38361 4.96655C6.62402 5.20696 6.62402 5.59673 6.38361 5.83714L5.28986 6.93089C5.17007 7.05068 5.01251 7.11138 4.85497 7.11138C4.69825 7.11138 4.53987 7.05149 4.42007 6.93169L3.8728 6.38442C3.63239 6.144 3.63239 5.75423 3.8728 5.51382C4.11321 5.27423 4.50216 5.27341 4.74339 5.51382L4.85577 5.62625L5.51462 4.9674C5.75421 4.72617 6.1432 4.72614 6.38361 4.96655ZM6.38361 9.06911C6.62402 9.30952 6.62402 9.69929 6.38361 9.9397L5.28986 11.0335C5.17007 11.1532 5.01251 11.2139 4.85497 11.2139C4.69825 11.2139 4.53987 11.154 4.42007 11.0343L3.8728 10.487C3.63239 10.2466 3.63239 9.8568 3.8728 9.61639C4.11321 9.3768 4.50216 9.37598 4.74339 9.61639L4.85577 9.72882L5.51462 9.06996C5.75421 8.82873 6.1432 8.8287 6.38361 9.06911Z" fill="#00201F" />
                            </svg>
                        </span>
                        <div>
                            <p className="xl:text-lg  text-base text-[#1E1E1E] leading-[100%] ">{cert.title}</p>
                            <p className="text-[#A4A4A4] md:text-base text-sm  leading-[160%]">{cert.institution} {cert.year}</p>
                        </div>
                    </div>
                )) }
            </div>

            <button onClick={() => setShowAllCertifications(!showAllCertifications)}     className={`border border-[#DCE4E8] rounded-md px-6 py-2 text-center ${certiFicateData.length > 2 ? 'block' : 'hidden'}`}>
               {showAllCertifications ? 'See Less' : 'See All'}
            </button>
        </div>
    );
};

export default CertificateComponent;