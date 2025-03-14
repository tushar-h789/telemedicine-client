import React from 'react'
import ExploreService from '../_components/_landing_page/ExploreService'
import UserRating from '../_components/_landing_page/userRating'
import Suggestedcoach from '../_components/_landing_page/shared/Suggestedcoach'
import OurCoach from '../_components/_landing_page/shared/OurCoach'
import { coachesDataTestHome, coachesDataHome } from './_coach-data/coachData'
import Testimonials from '../_components/_landing_page/shared/Testimonials'
import { TestiData } from '../_components/_landing_page/shared/data/testiData'
import AboutCompany from '../_components/_landing_page/AboutCompany'
import FAQAccordion from '../_components/_landing_page/shared/FaqQuestion'
import faqData from '../_components/_landing_page/shared/data/faqdata'
import ExpertCoachesPage from './expert-coach/ExpertCoach'
import FormContact from '../_components/_landing_page/FormSection'
import BannerHome from './_banner/BannerHome'
import img from '@/public/homeBanner.png'

const TestHeader = {
  heading: 'Testimonials',
  title: "What Our Clients Are Saying",
  description:
    'Explore a variety of services offered by experienced coaches, dedicated to helping you achieve your personal and professional goals.',
}

export default function Home() {
  return (
    <div>
      <BannerHome title="Find Your Perfect Coach for Life, Wellness & Nutrition"
        description="Empower your journey with expert coaching tailored to your goals, improve health, navigate transitions, or achieve life balance effortlessly."
        button1Text="Hire Now"
        button2Text="Read More"
        imageUrl= {img} ></BannerHome>
      <ExploreService></ExploreService>
      <UserRating bgColor={true}></UserRating>
      <Suggestedcoach></Suggestedcoach>
      <OurCoach coachesDataTest={coachesDataTestHome} coachesData={coachesDataHome}></OurCoach>
      <Testimonials testimonials={TestiData} TestHeader={TestHeader}></Testimonials>
      <AboutCompany></AboutCompany>
      <FormContact bgColor={false}></FormContact>
      <ExpertCoachesPage></ExpertCoachesPage>
      <FAQAccordion faqs={faqData} />
    </div>
  )
}
