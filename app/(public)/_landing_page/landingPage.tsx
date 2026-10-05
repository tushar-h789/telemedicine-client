

import React from "react";
// import Banner from './banner';
import AboutCompany from "./AboutCompany";
import ExploreService from "./ExploreService";
import OurCoach from "./shared/OurCoach";

import Testimonials from "./shared/Testimonials";

import { coachesDataTest } from "./shared/data/coachedData";

import { TestiData, TestHeader } from "./shared/data/testiData";
import FormContact from "./FormSection";
import FAQAccordion from "./shared/FaqQuestion";
import faqData from "./shared/data/faqdata";
import Banner from "./banner";
import UserRating from "./user-rating";
import { useGetAllFilteredCoachesQuery } from "@/src/redux/api/allCoachApi";

// import { useGetAllFilteredCoachesQuery } from "@/src/redux/api/allCoachApi";

const LandingPage = () => {


  const { data: coachesDatas} = useGetAllFilteredCoachesQuery(undefined);

 const coachesDataList = (coachesDatas || [])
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
      <Banner />
      <UserRating bgColor={false} />
      <AboutCompany />
      <ExploreService />
      <OurCoach
        coachesDataTest={coachesDataTest}
        coachesData={coachesDataList}
      />
      <Testimonials
        testimonials={TestiData}
        TestHeader={TestHeader}
       />
      <FormContact bgColor={true} />
      <FAQAccordion faqs={faqData} />
    </div>
  );
};

export default LandingPage;
