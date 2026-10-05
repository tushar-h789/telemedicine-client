import React from "react";

import { coachesDataTestHome } from "./_coach-data/coachData";
import ExpertCoachesPage from "./expert-coach/ExpertCoach";
import BannerHome from "./_banner/BannerHome";
import img from "@/public/homeBanner.png";
import coachBanner from "@/public/home/coachBanner.png"
import ExploreService from "../../../(public)/_landing_page/ExploreService";

import Suggestedcoach from "../../../(public)/_landing_page/shared/Suggestedcoach";
import OurCoach from "../../../(public)/_landing_page/shared/OurCoach";
import Testimonials from "../../../(public)/_landing_page/shared/Testimonials";
import AboutCompany from "../../../(public)/_landing_page/AboutCompany";
import FormContact from "../../../(public)/_landing_page/FormSection";
import FAQAccordion from "../../../(public)/_landing_page/shared/FaqQuestion";
import { TestiData } from "../../../(public)/_landing_page/shared/data/testiData";
import faqData from "../../../(public)/_landing_page/shared/data/faqdata";
import UserRating from "../../../(public)/_landing_page/user-rating";
import { useGetAllFilteredCoachesQuery } from "@/src/redux/api/allCoachApi";
import authApi from "@/src/redux/features/auth/authApi";
import CoachFeaturesComponent from "./coach-feature/coach-feature";




const TestHeader = {
  heading: "Testimonials",
  title: "What Our Clients Are Saying",
  description:
    "Explore a variety of services offered by experienced coaches, dedicated to helping you achieve your personal and professional goals.",
};

export default function Home() {
  const { data: coachesDatas} =
    useGetAllFilteredCoachesQuery(undefined);
  const {data:userData} = authApi.useMeQuery(undefined);
    const isCoach = userData?.data?.type === "coach";


  const coachesData = (coachesDatas || [])
    .map((coach) => ({
      name: coach?.name,
      title: coach?.categories,
      id: coach?.id,
      imageUrl: {
        src: `${
          process.env.NEXT_PUBLIC_API_URL_IMAGE
        }/storage/avatar/${encodeURIComponent(coach?.avatar)}`,
      },
      rating: coach?.rating || "Regular",
    }))
    .sort(() => Math.random() - 0.5); // ← simple shuffle

  return (
    
    <div>
        <BannerHome
          title="Find Your Perfect Coach for Life, Wellness & Nutrition"
          description="Empower your journey with expert coaching tailored to your goals, improve health, navigate transitions, or achieve life balance effortlessly."
          button1Text="Hire Now"
          button2Text= "Read More"
          imageUrl={ isCoach ? coachBanner : img}
          isCoach={isCoach}
        />
      {isCoach && <CoachFeaturesComponent />}
      <ExploreService />
      <UserRating bgColor={true} />
      <Suggestedcoach />
      <OurCoach
        coachesDataTest={coachesDataTestHome}
        coachesData={coachesData}
      />
      <Testimonials testimonials={TestiData} TestHeader={TestHeader} />
      <AboutCompany />
      <FormContact bgColor={false} />
      <ExpertCoachesPage />
      <FAQAccordion faqs={faqData} />
    </div>
  );
}
