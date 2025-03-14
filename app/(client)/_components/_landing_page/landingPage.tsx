import React from "react";
// import Banner from './banner';
import UserRating from "./userRating";
import AboutCompany from "./AboutCompany";
import ExploreService from "./ExploreService";
import OurCoach from "./shared/OurCoach";

import Testimonials from "./shared/Testimonials";
import { coachesData, coachesDataTest } from "./shared/data/coachedData";
import { TestiData, TestHeader } from "./shared/data/testiData";
import FormContact from "./FormSection";
import FAQAccordion from "./shared/FaqQuestion";
import faqData from "./shared/data/faqdata";
import Banner from "./banner";

const LandingPage = () => {
  return (
    <div>
      <Banner/>
      <UserRating bgColor={false}></UserRating>
      <AboutCompany></AboutCompany>
      <ExploreService></ExploreService>
      <OurCoach
        coachesDataTest={coachesDataTest}
        coachesData={coachesData}
      ></OurCoach>
      <Testimonials
        testimonials={TestiData}
        TestHeader={TestHeader}
      ></Testimonials>
      <FormContact bgColor={true}></FormContact>
      <FAQAccordion faqs={faqData} />
    </div>
  );
};

export default LandingPage;
