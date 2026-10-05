import React from "react";
import Image from "next/image";
import { FaEye } from "react-icons/fa";
import { FaEllipsisV } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import authApi from "@/src/redux/features/auth/authApi";
import coachDashboarConsumerApi from "@/src/redux/features/coach-api/consumerApi";

interface AppointmentCardProps {
  doctorName: string;
  specialty: string;
  meetingTime: string;
  timeleft: string;
  avater: string; // Add avatar prop
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({
  doctorName,
  specialty,
  meetingTime,
  timeleft,
  avater,
}) => {
  const [showCallOptions, setShowCallOptions] = React.useState(false);
  const router = useRouter();
  const popupRef = React.useRef<HTMLDivElement>(null);
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        setShowCallOptions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCallOption = (type: "audio" | "video") => {
    setShowCallOptions(false);
    router.push(`/dashboard/${type}-call`);
  };

  return (
    <div className="rounded-lg bg-[#F9FAFB]">
      <div className="flex flex-col p-[10px]">
        <div className="flex flex-col inter gap-4">
          <div className="flex gap-4">
            <div className="">
              <Image
                src={`${imageUrl}/storage/avatar/${avater}` || null}
                alt={doctorName}
                width={100}
                height={100}
                className="rounded-full w-[30px] h-[30px] object-cover"
                crossOrigin="anonymous"
              />
            </div>
            <div className="flex flex-col gap-1 w-[90%]">
              <h3 className="text-base  leading-[160%] font-[600] text-[#070707]">
                {doctorName}
              </h3>
              <p className="text-sm text-[#777980]">{specialty}</p>
              <p className="text-sm text-[#777980]">
                Meeting Time: {meetingTime} Time left: {timeleft}
              </p>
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
              <div
                ref={popupRef}
                className="absolute bottom-full left-0 w-full mb-2 bg-white rounded-lg shadow-lg p-2"
              >
                <button
                  onClick={() => handleCallOption("audio")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
                >
                  Audio Call
                </button>
                <button
                  onClick={() => handleCallOption("video")}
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
  // const [coaches, setCoaches] = useState<any[]>([]);
  // const [consumers, setConsumers] = useState<any[]>([]);

  const handleToggleVisibility = () => {
    setIsHidden(!isHidden);
    setIsOpen(false); // Close dropdown after clicking
  };

  const {data:userData} = authApi.useMeQuery(undefined)
  const { data: coachData, } =
    authApi.useGetUserHiredCoachesQuery(undefined);

  const { data: consumerData } =
    coachDashboarConsumerApi.useGetCoachDashboardConsumerQuery(undefined);
  const consumerDataList = consumerData?.customerlist || [];
  const coachDataList = coachData?.coachesList || [];

  // useEffect(() => {
  //   if (!isLoadings && coachData && consumerDataList) {
  //     console.log(consumerDataList,"djkjkfjhfd")
  //     setConsumers(consumerDataList);
  //     setCoaches(coachData?.coachesList);
  //   }
  // }, [isLoadings, coachData, consumerDataList]);

  const parseTimeLeft = (timeleft: string): number => {
    const match = timeleft.match(/(?:(\d+)d)?\s*(?:(\d+)h)?\s*(?:(\d+)m)?/);
    if (!match) return Infinity;

    const days = parseInt(match[1] || "0", 10);
    const hours = parseInt(match[2] || "0", 10);
    const minutes = parseInt(match[3] || "0", 10);

    return days * 1440 + hours * 60 + minutes;
  };
  const now = new Date();

  const appointments = ( coachDataList || [])
    .map((coach) => {
      // if (coach?.status == "CONFIRMED") return null;
      const timeleftRaws = coach.timeleft?.trim();
      if (
        !coach ||
        !coach.appointmentDate || // skip if no date
        timeleftRaws === "No available time left"      // skip if no timeleft
      ) {
        return null;
      }

      const date = new Date(coach?.appointmentDate);
      if (date < now) return null;
      const timeleftRaw = coach?.timeleft || "";

      return {
        doctorName: coach?.name || "No name",
        specialty: coach?.category || "No category",
        meetingTime: date.toLocaleString(),
        timeleft: timeleftRaw,
        avater: coach?.avater,
        minutesLeft: parseTimeLeft(timeleftRaw),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.minutesLeft - b.minutesLeft) // Sort by soonest
    .slice(0, 2); // Take only 2 with least time left



    const consumerAppointments = (consumerDataList || [])
    .map((consumer) => {
      // if (consumer?.status == "CONFIRMED") return null;
      // const timeleftRaws = consumer?.timeleft?.trim();
      
      
     
      // if (
      //   !consumer ||
      //   !consumer?.appointmentDate || // skip if no date
      //   timeleftRaws === "No available time left" || 
      //   consumer?.ServiceType.toLowerCase() === "one time"
      // ) return null;

  

      if(consumer?.status !== "CONFIRMED"  || consumer?.ServiceType.toLowerCase() === "subscription") return null;

      const date = new Date(consumer.appointmentDate);
      if (date < now) return null;
      const timeleftRaw = consumer.timeleft || "";

      return {
        doctorName: consumer.customer_name || "No name",
        meetingTime: date.toLocaleString(),
        timeleft: timeleftRaw,
        avater: consumer.customer_avatar,
        minutesLeft: parseTimeLeft(timeleftRaw),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.minutesLeft - b.minutesLeft) // Sort by soonest
    .slice(0, 2); // Take only 2 with least time left

    
    
  return (
    <div className="container mx-auto ">
      <div className="flex justify-between items-center">
        <h2 className="xl:text-2xl  md:text-lg text-lg mb-4 text-[#004D49] dmSerif font-normal leading-[150%] ">
          Upcoming Appointments
        </h2>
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
                  {isHidden ? (
                    <FaEye className="text-base" />
                  ) : (
                    <FaRegEyeSlash className="text-base" />
                  )}
                </span>
                <span className="text-xs inter leading-[160%]">
                  {isHidden ? "Show Appointment" : "Hide Appointment"}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
      <div
        className={`${
          isHidden ? "hidden" : "flex flex-col gap-4"
        } transition-opacity duration-300`}
      >
        {userData?.data?.type === "user" &&
          appointments.map((appointment, index) => (
            <AppointmentCard
              key={`${index}`}
              doctorName={appointment.doctorName}
              specialty={appointment.specialty}
              meetingTime={appointment.meetingTime}
              timeleft={appointment.timeleft}
              avater={appointment.avater} // Pass the avatar prop to the AppointmentCard component
            />
          ))}
        {userData?.data?.type === "coach" &&
          consumerAppointments.map((appointment, index) => (
            <AppointmentCard
              key={`${index}`}
              doctorName={appointment.doctorName}
              specialty=""
              meetingTime={appointment.meetingTime}
              timeleft={appointment.timeleft}
              avater={appointment.avater} // Pass the avatar prop to the AppointmentCard component
            />
          ))}
      </div>
    </div>
  );
};

export default UpcomingAppointments;
