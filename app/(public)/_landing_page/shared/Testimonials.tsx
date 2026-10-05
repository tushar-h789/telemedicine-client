import React from "react";
import Image from "next/image";
import { StaticImageData } from 'next/image';
import reviewApi from "@/src/redux/features/review/reviewApi";


// Define the Testimonial and TestHeader types
interface Testimonial {
  image: StaticImageData; // Ensure this matches the data type
  quote: string; // The testimonial text
  name: string; // Name of the person giving the testimonial
  occupation: string; // Occupation of the person
}

interface TestHeader {
  heading: string; // Header text
  title: string; // Title text
  description: string; // Description text
}

interface TestimonialsProps {
  testimonials: Testimonial[]; // Use the defined type for testimonials
  TestHeader: TestHeader; // Use the defined type for TestHeader
}

const Testimonials: React.FC<TestimonialsProps> = ({TestHeader }) => {

  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;
  const { data, isLoading } = reviewApi.usePublicReviewGetQuery(undefined)
  const reviewData = data?.data
  // console.log(reviewData, "review data")




  return (
    <div className="">
      <div className="container mx-auto 2xl:px-0 px-5 lg:py-[120px] md:py-[100px] py-[60px] inter">
        <div className="lg:mb-[40px] md:mb-[30px] mb-[20px]">
          <p className="text-[#06000F] text-[16px] font-normal leading-[180%]">{TestHeader.heading}</p>
          <h2 className="text-[#004D49] dmSerif mb-4 lg:text-[48px] md:text-[36px] text-[32px] leading-[120%]">{TestHeader.title}</h2>
          <p className={`text-[#58545E] text-lg font-normal leading-[180%] ${TestHeader.heading === "Testimonials" ? "max-w-[700px]" : ""}`}>{TestHeader.description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-8 md:mt-0">
          {reviewData?.map((testimonial, index) => (
            <div key={index} className={`bg-white rounded-[8px] ${index === 0 ? "mt-0" : index === 1 ? "lg:mt-[200px]" : index === 2 ? "lg:mt-[40px]" : ""}`}>
              {isLoading ? (
                <div className="w-32 h-10 bg-gray-300 rounded animate-pulse"></div>
              ) : (
                <Image
                  src={`${imageUrl}/public/storage/avatar/${reviewData?.reviewer_avatar}` || null }  // Use null instead of an empty string
                  alt={testimonial?.name || 'Default Image'}  // Provide a default alt text in case name is undefined
                  width={100}
                  height={100}
                  className="w-full h-[360px] object-cover rounded-[8px] mb-[30px]"
                />)
              }

              <p className="text-[#58545E] text-[18px] font-normal leading-[155%]">{testimonial.testimonial}</p>
              <h3 className="text-[#004D49] font-[500] leading-[180%] mt-[30px]">{testimonial.reviewer_name}</h3>
              <p className="text-[#06000F] text-[16px] font-normal leading-[180%] opacity-70">{testimonial.reviewer_profession}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;