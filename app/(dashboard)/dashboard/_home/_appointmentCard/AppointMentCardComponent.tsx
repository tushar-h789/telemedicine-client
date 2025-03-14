import React from "react";
import Image from "next/image";
import doctorImg from "@/public/dashboard/Ellipse 497.png";
import { FaEye } from "react-icons/fa";
import { FaEllipsisV } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa6";
import { useRouter } from "next/navigation";


interface AppointmentCardProps {
  doctorName: string;
  specialty: string;
  meetingTime: string;
  timeLeft: string;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ doctorName, specialty, meetingTime, timeLeft }) => {
  const [showCallOptions, setShowCallOptions] = React.useState(false);
  const router = useRouter();
  const popupRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setShowCallOptions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleCallOption = (type: 'audio' | 'video') => {
    setShowCallOptions(false);
    router.push(`/dashboard/${type}-call`);
  };

  return (
    <div className="rounded-lg bg-[#F9FAFB]">
      <div className="flex flex-col p-[10px]">
        <div className="flex flex-col inter gap-4">
          <div className="flex gap-1">
            <div className="   xl:mr-4 mr-2">
              <Image src={doctorImg} alt="doctor" />
            </div> {/* Placeholder for doctor image */}
            <div className="flex flex-col gap-1">
              <h3 className="text-base  leading-[160%] font-[600] text-[#070707]">{doctorName}</h3>
              <p className="text-sm text-[#777980]">{specialty}</p>
              <p className="text-sm text-[#777980]">Meeting Time: {meetingTime} Time left: {timeLeft}</p>
            </div>
          </div>
          <div className="relative">
            <button 
              onClick={() => setShowCallOptions(!showCallOptions)}
              className="w-full bg-[#004D49] text-white inter leading-[160%] font-[500] py-[10px] px-6 rounded-[6px] transition-all cursor-pointer"
            >
              Join Meeting
            </button>
            {showCallOptions && (
              <div ref={popupRef} className="absolute bottom-full left-0 w-full mb-2 bg-white rounded-lg shadow-lg p-2">
                <button 
                  onClick={() => handleCallOption('audio')}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
                >
                  Audio Call
                </button>
                <button 
                  onClick={() => handleCallOption('video')}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
                >
                  Video Call
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


const UpcomingAppointments: React.FC = () => {

  const [isOpen, setIsOpen] = React.useState(false);
  const [isHidden, setIsHidden] = React.useState(false);

  const handleToggleVisibility = () => {
    setIsHidden(!isHidden);
    setIsOpen(false); // Close dropdown after clicking
  };

  const appointments = [
    {
      doctorName: 'Dr. Anamika Sarker',
      specialty: 'Medicine Specialist',
      meetingTime: '02:00 PM',
      timeLeft: '(1hr)',
    },
    {
      doctorName: 'Dr. Anamika Sarker',
      specialty: 'Medicine Specialist',
      meetingTime: '06:00 PM',
      timeLeft: '(5hr)',
    },
  ];

  return (
    <div className="container mx-auto ">
      <div className="flex justify-between items-center">
        <h2 className="xl:text-2xl md:text-lg text-lg mb-4 text-[#004D49] dmSerif font-normal leading-[150%] ">Upcoming Appointments</h2>
        <div
                    className="relative cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <FaEllipsisV className="rotate-90 text-[#D4D4D4]" />
                    {isOpen && (
                        <div className="cursor-pointer absolute right-0 top-full p-[14px] bg-white rounded-md shadow-lg">
                            <button
                                onClick={handleToggleVisibility}
                                className="cursor-pointer flex w-[151px] justify-center items-center gap-2 text-[#1E1E1E]"
                            >
                                <span>
                                    {isHidden ? <FaEye className="text-base" /> : <FaRegEyeSlash className="text-base" />}
                                </span>
                                <span className="text-xs inter leading-[160%]">
                                    {isHidden ? 'Show Appointment' : 'Hide Appointment'}
                                </span>
                            </button>
                        </div>
                    )}
                </div>
      </div>
      <div className={`${isHidden ? 'hidden' : 'flex flex-col gap-4'} transition-opacity duration-300`}>
        {appointments.map((appointment, index) => (
          <AppointmentCard
            key={index}
            doctorName={appointment.doctorName}
            specialty={appointment.specialty}
            meetingTime={appointment.meetingTime}
            timeLeft={appointment.timeLeft}
          />
        ))}
      </div>
    </div>
  );
};


export default UpcomingAppointments;  