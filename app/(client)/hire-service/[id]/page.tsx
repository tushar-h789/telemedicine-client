"use client";

import { useParams } from "next/navigation";
import { useGetHireCoachDetailsQuery } from "@/src/redux/api/allCoachApi";
import Image from "next/image";

import Testimonials from "../../../(public)/_landing_page/shared/Testimonials";
import {
  TestHeader,
  TestiData,
} from "../../../(public)/_landing_page/shared/data/testiData";
import Suggestedcoach from "../../../(public)/_landing_page/shared/Suggestedcoach";
import { useRouter } from "next/navigation";

export default function HireService() {
  const router = useRouter();
  const { id } = useParams();

  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;
  const { data: coachDetails, isLoading } = useGetHireCoachDetailsQuery(id);

  const coach = coachDetails?.data;

  console.log("coachDetails", coachDetails?.data);

  // Map through service_document to find thumbnail and certificates
  const thumbnailImage = coach?.service_document?.find(
    (doc) => doc.type === "thumbnail"
  );

  const certificateImages = coach?.service_document?.filter((doc) => doc.type === "certificate") || [];

  console.log(certificateImages,"dfdfjk")

  if (isLoading) {
    return <div>Loading...</div>;
  }

  window.scrollTo({
    top:0,
    behavior:"smooth"
  })

  const handleBookNow = () => {
    router.push(`/coach-hair/${id}`);
  };

  return (
    <div className="mx-auto px-4 py-12">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="text-5xl text-[#1A1816] dmSerif">{coach?.category}</h1>

          <div className="space-y-2">
            <p className="text-[#1A1816] text-lg inter">
              {coach?.service_provider_name}
            </p>
            <p className="text-[#1A1816] flex items-center gap-2 text-lg inter">
              <span>{coach?.certification}</span>
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between gap-2 text-[#1A1816] text-lg font-medium inter">
              <div>
                <h2>Duration:</h2>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#1A1816]">
                  {coach?.duration} Minutes
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[#1A1816] text-lg font-medium inter">
            <p className="">Available Time:</p>
            <p className="text-[#5E5E5E]">
              {coach?.schedules[0]?.startTime} - {coach?.schedules[0]?.endTime}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-[#06000F] text-2xl font-medium">
              About This Session:
            </p>
            <p className="text-[#5E5E5E] leading-relaxed">
              {coach?.descriptions}
            </p>
          </div>

          <button
            onClick={handleBookNow}
            className="w-full bg-[#004D49] text-white py-3 px-6 rounded-full hover:bg-[#004D49]/90 transition-all text-center"
          >
            Book Now ${coach?.price}
          </button>
        </div>

        {/* Right Image - Show if type is thumbnail */}
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
          {/* <Image
            src={
              thumbnailImage
                ? `http://192.168.5.31:4000/public/storage/documents/${thumbnailImage.file_path}`
                : "/img/default-service.jpg"
            }
            alt={thumbnailImage?.file_name || "Service Thumbnail"}
            width={800}
            height={600}
            className="w-full h-full object-cover"
            priority
          /> */}
          <Image
            src={`${imageUrl}/storage/documents/${thumbnailImage?.file_path}`}
            alt={thumbnailImage?.file_name || "Service Thumbnail"}
            width={100}
            height={100}
            className="w-full h-full rounded-[12px] object-cover "
          />
        </div>
      </div>

      {/* Certificates Section - Show if type is certificate */}
      {certificateImages.length > 0 && (
        <div className="bg-[#E6EDED] mt-20">
          <div className="container mt-20 py-28">
            <div className="px-5 mb-8">
              <h3 className="text-base font-medium text-[#06000F] mb-2">
                Certificate
              </h3>
              <h2 className="text-5xl font-semibold text-[#004D49] mb-4 leading-14">
                Certified for Excellence
              </h2>
              <p className="text-[#5E5E5E] mt-2">
                Browse the coach&apos;s verified qualifications and achievements to
                ensure you&apos;re in expert hands.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {certificateImages.map((cert) => (
                <div
                  key={cert.id}
                  className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group"
                >
                  <Image
                    src={`${imageUrl}/storage/documents/${cert?.file_path}`}
                    alt={cert?.file_name || "Service certificate"}
                    width={100}
                    height={100}
                    className="w-full h-full rounded-[12px] object-cover "
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xl font-medium">View</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* our clients */}
      <Testimonials testimonials={TestiData} TestHeader={TestHeader} />

      {/* suggest coach */}
      <Suggestedcoach />
    </div>
  );
}
