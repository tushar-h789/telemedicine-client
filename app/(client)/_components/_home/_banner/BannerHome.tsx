import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { FaPlus } from "react-icons/fa6";
import authApi from "@/src/redux/features/auth/authApi";
import { useGetAllFilteredCoachesQuery } from "@/src/redux/api/allCoachApi";

interface SectionProps {
  title: string;
  description: string;
  button1Text: string;
  button2Text: string;
  imageUrl: StaticImageData;
  isCoach:boolean;
}

const BannerHome: React.FC<SectionProps> = ({
  title,
  description,
  button1Text,
  button2Text,
  imageUrl: imageUrl2,
  isCoach = false, // Default value for isCoach
}) => {
  const { data: userData } = authApi.useMeQuery(undefined);
  const { data: coachData } = useGetAllFilteredCoachesQuery(undefined);
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  return (
    <div className="mt-[20px] px-5 2xl:px-0">
      <div
        className="max-w-[1849px] mx-auto lg:h-[788px] md:h-[450px] h-[400px]  rounded-[12px]"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.00) 35.08%, rgba(0, 0, 0, 0.50) 77.71%) , url(${imageUrl2.src})`,
          // backgroundImage: ` url(${imageUrl2.src})`,
          // backgroundColor: "lightgray",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          // height: '476px',
          width: "100%",
          position: "relative",
        }}
      >
        {/* <Image src={banner} alt='banner' /> */}
        <div className=" w-full  flex flex-col justify-center items-center h-full px-2 md:px-0 ">
          {!isCoach && (
            <div
              className="flex justify-center items-center bg-white rounded-full p-[10px] mb-4"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.70)" }}
            >
              {coachData?.slice(0, 4)?.map((coach, index) => {
                return (
                  <Image
                    src={`${imageUrl}/storage/avatar/${encodeURIComponent(
                      coach?.avatar || ""
                    )}`}
                    alt={coach?.name}
                    key={index}
                    width={100}
                    height={100}
                    className="rounded-full first:ml-0 -ml-[26px] w-12 h-12 object-cover"
                    crossOrigin="anonymous"
                  />
                );
              })}
              {/* <Image className="-ml" src={elipsis1} alt="banner" />
            <Image src={elipsis2} className="ml-[-26px]" alt="banner" />
            <Image src={elipsis3} className="ml-[-26px]" alt="banner" />
            <Image src={elipsis4} className="ml-[-26px]" alt="banner" /> */}

              <div className="rounded-full h-[48.36px] flex justify-center items-center ml-[-26px] w-[48.36px]  bg-[#004D49]">
                <FaPlus className="text-white text-2xl" />
              </div>
            </div>
          )}
          <h1
            className={`text-white lg:text-[72px] md:text-[52px] text-2xl leading-[120%] dmSerif   ${
              isCoach ? "text-left max-w-[884px]" : "text-center max-w-[1039px]"
            } `}
          >
            {isCoach ? "Grow Your Coaching Business With Us " : title}
          </h1>
          <p
            className={`text-white mt-4 lg:text-2xl md:text-lg text-sm leading-[160%]  ${
              isCoach ? "text-left max-w-[884px]" : "text-center max-w-[909px]"
            } `}
          >
            {isCoach
              ? "Reach more clients, streamline your coaching sessions with powerful tools, grow your brand, and make a lasting positive impact."
              : description}
          </p>

          <div className={`${isCoach ? "max-w-[884px] w-full " : ""}`}>
            <div className="flex md:gap-6 gap-3 lg:mt-8 mt-5 ">
              {userData?.["data"]?.type === "user" && (
                <button>
                  <Link
                    href="/coach-list"
                    className="md:px-[28px] px-4 md:py-3 py-2 border hover:border-[#004D49] border-white [#004D49] hover:bg-[#004D49] md:text-base text-sm hover:text-white text-white rounded-[100px] font-medium"
                  >
                    {button1Text}
                  </Link>
                </button>
              )}
              <button>
                <Link
                  href=""
                  className="md:px-[28px] px-4 md:py-3 py-2 border border-white hover:bg-[#004D49] hover:border-[#004D49] md:text-base text-sm hover:text-white  text-white rounded-[100px] font-medium"
                >
                  {isCoach ? "Learn More" : button2Text}
                </Link>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerHome;
