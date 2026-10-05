"use client";

import { useParams } from "next/navigation";
import {
  useGetCoachDetailsQuery,
} from "@/src/redux/api/allCoachApi";
import ServiceCard from "@/app/(client)/profile-details/_components/ServiceCard";
import CoachPlan from "@/app/(client)/profile-details/_components/coach-plan";
import Loading from "@/app/loading";

const MyServicePage = () => {
  const { id } = useParams();
  const { data: coachDetails, isLoading } = useGetCoachDetailsQuery(id);

  const coachs = coachDetails?.data;

  if(isLoading) {
    return <Loading/>; 
  }


  return (
    <div className="bg-[#E6EDED] py-[120px]">
      <div className="max-w-[1200px] mx-auto px-5 2xl:px-0">
        <div className=" md:mb-8 mb-6">
          <h2 className="lg:text-[48px] md:text-[32px] text-2xl leading-[120%] dmSerif mb-2  text-[#004D49]">
            Available Services
          </h2>
          <p className="md:text-lg text-base leading-[180%] text-[#58545E]">
            Discover holistic sessions crafted to help you reduce stress, build
            healthy habits, and achieve balance in daily life.
          </p>
        </div>

        <div>
          <div>
            <h2 className="dmSerif text-2xl leading-[120%] text-[#004D49] mb-8">
              Daily Service:
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coachs?.map((coach) => (
              <ServiceCard
                key={coach.id}
                coach={coach}
                // {...coach}
              />
            ))}
          </div>
          <h2 className="dmSerif text-2xl leading-[120%] text-[#004D49] mt-10 mb-8">
            Monthly Service:
          </h2>
          <div className="grid md:grid-cols-3 lg:gap-6 gap-4 h-full ">
            {coachs?.map(
              (coach) =>
                coach.schedules?.[0]?.frequency === "MONTHLY" && (
                  <CoachPlan key={coach.id} coach={coach} />
                )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyServicePage;
