import React from 'react'
import UserRating from '../_components/_landing_page/userRating'
import ExploreService from '../_components/_landing_page/ExploreService'
import Suggestedcoach from '../_components/_landing_page/shared/Suggestedcoach'
import FormContact from '../_components/_landing_page/FormSection'
import FAQAccordion from '../_components/_landing_page/shared/FaqQuestion'
import faqData from '../_components/_landing_page/shared/data/faqdata'
import ChooseUs from './_choose-us/ChooseUs'
import AboutSection from './_about-section/AboutSection'
import ShareBanner from './_banner/ShareBanner'
import bannerImage from "@/public/about.png"
export default function AboutUs() {
  return (
    <div>
      
      <ShareBanner 
        bannerImage={bannerImage.src}
        title="Empowering Your Journey with Expert Coaching"
        description="Transform your life with personalized coaching services tailored to your unique goals and aspirations."
      />
      <AboutSection />
      <UserRating bgColor={true} />
      <ExploreService />
      <ChooseUs />
      <Suggestedcoach />
      <FormContact bgColor={true} />
      <FAQAccordion faqs={faqData} />
    </div>
  )
}
