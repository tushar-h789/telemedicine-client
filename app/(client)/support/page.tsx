"use client";

import React, { useState } from "react";
import ShareBanner from "../about-us/_banner/ShareBanner";
import bannerImage from "@/public/img/about/about.png";

// First, import toast
import { toast } from "react-hot-toast";

export default function Support() {
  // Add form state and error state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    position: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    success?: boolean;
    message?: string;
  }>({});

  // Add form handling
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Log the updated value
    console.log(`${name} changed to:`, value);
  };

  // Validate form fields
  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      name: "",
      email: "",
      position: "",
      message: "",
    };

    if (!formData.name.trim()) {
      newErrors.name = "First name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
      isValid = false;
    }

    if (!formData.position) {
      newErrors.position = "Please select a position";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({});

    try {
      if (!validateForm()) {
        throw new Error("Please fill all required fields correctly");
      }

      const response = await fetch("http://localhost:8000/api/v1/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      // Show success toast
      toast.success("Message sent successfully!");
      
      // Clear form
      setFormData({
        name: "",
        email: "",
        position: "",
        message: "",
      });
      
      setSubmitStatus({
        success: true,
        message: "Message sent successfully!"
      });
    } catch (error) {
      console.error("Error:", error);
      // Show error toast
      toast.error("Failed to send message. Please try again later.");
      
      setSubmitStatus({
        success: false,
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <ShareBanner
        bannerImage={bannerImage.src}
        title="How Can We Help You Today?"
        description="Get the support you need with our dedicated team of experts"
      />
      <div className="container pt-[120px]">
        <div className="h-[978px] bg-white rounded-tr-3xl rounded-br-3xl flex-col justify-start items-start gap-8 inline-flex">
          <div className="self-stretch justify-start items-start gap-12 inline-flex">
            <div className="grow shrink basis-0 flex-col justify-center items-start gap-14 inline-flex">
              <div className="self-stretch h-[164px] flex-col justify-start items-start gap-4 flex">
                <div className="self-stretch text-[#004d49] text-[40px] font-normal font-['DM Serif Text'] leading-[52px]">
                  How Can We Assist You?
                </div>
                <div className="self-stretch text-[#58545e] text-lg font-normal font-['Inter'] leading-[180%]">
                  Have questions about our services or need more information?
                  Reach out to us, and we&apos;ll provide the answers
                  you&apos;re looking for.
                </div>
              </div>
              <div className="self-stretch flex-col justify-end items-center gap-4 flex">
                <div
                  className="self-stretch h-[130px] px-6 py-4 mt-14 bg-white rounded-2xl border border-[#e6e6e6] flex-col justify-start items-start gap-3 flex cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => (window.location.href = "tel:1234567890")}
                >
                  <div className="self-stretch text-[#222831] text-2xl font-semibold font-['Inter'] leading-[38.40px]">
                    Phone Number
                  </div>
                  <div className="justify-start items-center gap-3 inline-flex">
                    <div className="w-12 h-12 relative">
                      <div className="w-12 h-12 left-0 top-0 absolute bg-[#004d49] rounded-full" />
                      <div
                        data-svg-wrapper
                        className="left-[14.50px] top-[14.50px] absolute"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M6 0.5H0.5C0.5 13.1667 6.83333 19.5 19.5 19.5V14L15 12L12 15C8.3056 13.4167 6.58333 11.6944 5 8L8 5L6 0.5Z"
                            fill="white"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="w-[242px] text-[#222831] text-lg font-normal font-['Inter'] leading-relaxed">
                      (123) 456-7890
                    </div>
                  </div>
                </div>
                <div
                  className="self-stretch h-[130px] px-6 py-4 bg-white rounded-2xl border border-[#e6e6e6] flex-col justify-start items-start gap-3 flex overflow-hidden cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() =>
                    (window.location.href = "mailto:support@yourcompany.com")
                  }
                >
                  <div className="self-stretch text-[#222831] text-2xl font-semibold font-['Inter'] leading-[38.40px]">
                    Email
                  </div>
                  <div className="justify-start items-center gap-3 inline-flex">
                    <div className="w-12 h-12 relative">
                      <div className="w-12 h-12 left-0 top-0 absolute bg-[#004d49] rounded-full" />
                      <div
                        data-svg-wrapper
                        className="left-[12px] top-[12px] absolute"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M14.92 2.7868C12.967 2.73773 11.033 2.73773 9.07999 2.7868L9.02182 2.78826C7.497 2.82654 6.27002 2.85735 5.2867 3.0286C4.2572 3.20789 3.42048 3.55177 2.71362 4.26132C2.00971 4.9679 1.66764 5.79259 1.49176 6.8054C1.32429 7.76977 1.29878 8.9668 1.26719 10.4496L1.26593 10.5084C1.24469 11.5047 1.24469 12.4952 1.26594 13.4916L1.26719 13.5503C1.29879 15.0332 1.32429 16.2302 1.49176 17.1946C1.66764 18.2074 2.00972 19.0321 2.71362 19.7386C3.42048 20.4482 4.2572 20.7921 5.2867 20.9714C6.27001 21.1426 7.49697 21.1734 9.02177 21.2117L9.07999 21.2132C11.033 21.2622 12.967 21.2622 14.92 21.2132L14.9782 21.2117C16.503 21.1734 17.73 21.1426 18.7133 20.9714C19.7428 20.7921 20.5795 20.4482 21.2864 19.7386C21.9903 19.0321 22.3324 18.2074 22.5082 17.1946C22.6757 16.2302 22.7012 15.0332 22.7328 13.5503L22.7341 13.4916C22.7553 12.4952 22.7553 11.5047 22.7341 10.5084L22.7328 10.4496C22.7012 8.96682 22.6757 7.76979 22.5082 6.80542C22.3324 5.79261 21.9903 4.96792 21.2864 4.26134C20.5795 3.55179 19.7428 3.20791 18.7133 3.02862C17.73 2.85736 16.503 2.82655 14.9782 2.78827L14.92 2.7868ZM7.38182 7.85452C7.02527 7.64371 6.56533 7.76186 6.35452 8.11841C6.14371 8.47497 6.26186 8.93491 6.61841 9.14572L9.56043 10.8851C10.4313 11.4 11.1827 11.7501 12.0001 11.7501C12.8175 11.7501 13.569 11.4 14.4398 10.8851L17.3818 9.14572C17.7384 8.93491 17.8565 8.47497 17.6457 8.11841C17.4349 7.76186 16.975 7.64371 16.6184 7.85452L13.6764 9.59395C12.832 10.0931 12.3831 10.2501 12.0001 10.2501C11.6171 10.2501 11.1682 10.0931 10.3238 9.59395L7.38182 7.85452Z"
                            fill="white"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="w-[242px] text-[#222831] text-lg font-normal font-['Inter'] leading-relaxed">
                      support@yourcompany.com
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[978px] shadow-[0px_4px_40px_0px_rgba(0,0,0,0.05)] justify-start items-start gap-10 flex">
              <div className="grow shrink basis-0 p-8 bg-white rounded-2xl flex-col justify-start items-center gap-8 inline-flex">
                <div className="self-stretch h-[122px] flex-col justify-start items-start gap-4 flex">
                  <div className="text-center text-[#222831] text-[32px] font-medium font-['DM Serif Text'] leading-[41.60px]">
                    Technical Support
                  </div>
                  <div className="self-stretch text-[#58545e] text-lg font-normal font-['Inter'] leading-loose">
                    Experiencing an issue? Our support team is available to help
                    resolve any technical challenges you may face.
                  </div>
                </div>
                <div className="self-stretch h-[760px] flex-col justify-start items-center gap-[38px] flex">
                  <div className="self-stretch flex-col justify-start items-start gap-8 flex">
                    <div className="self-stretch h-[206px] flex-col justify-start items-start gap-4 flex">
                      <div className="self-stretch h-[95px] flex-col justify-start items-start gap-2 flex">
                        <div className="text-[#222831] text-lg font-medium font-['Inter'] leading-loose">
                          First Name
                        </div>
                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your name"
                          className="self-stretch px-5 py-2 bg-white rounded-xl border border-[#e6e6e6] text-[#888888] text-base font-normal font-['Inter'] leading-7"
                        />
                        {errors.name && (
                          <div className="text-red-500 text-sm mt-1">
                            {errors.name}
                          </div>
                        )}
                      </div>
                      <div className="self-stretch h-[95px] flex-col justify-start items-start gap-2 flex">
                        <div className="text-[#222831] text-lg font-medium font-['Inter'] leading-loose">
                          Email Address
                        </div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email"
                          className="self-stretch px-5 py-2 bg-white rounded-xl border border-[#e6e6e6] text-[#888888] text-base font-normal font-['Inter'] leading-7"
                        />
                        {errors.email && (
                          <div className="text-red-500 text-sm mt-1">
                            {errors.email}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="self-stretch justify-start items-start gap-4 inline-flex">
                      <div className="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex">
                        <div className="text-[#222831] text-lg font-medium font-['Inter'] leading-loose">
                          Select your Position
                        </div>
                        <select
                          name="position"
                          value={formData.position}
                          onChange={handleInputChange}
                          className="self-stretch px-5 py-3 bg-white rounded-xl border border-[#e6e6e6] text-[#888888] text-base font-normal font-['Inter'] leading-7"
                        >
                          <option value="">Position</option>
                          <option value="manager">Manager</option>
                          <option value="developer">Developer</option>
                          <option value="designer">Designer</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.position && (
                          <div className="text-red-500 text-sm mt-1">
                            {errors.position}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="self-stretch h-[221px] flex-col justify-start items-start gap-1.5 flex">
                      <div className="text-[#222831] text-lg font-medium font-['Inter'] leading-loose">
                        Message
                      </div>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="How can we help you? Brief description of care needs."
                        className="self-stretch px-5 py-[19px] bg-white rounded-lg border border-[#e6e6e6] text-[#888888] text-base font-normal font-['Inter'] leading-7 min-h-[150px]"
                      />
                      {errors.message && (
                        <div className="text-red-500 text-sm mt-1">
                          {errors.message}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="self-stretch h-[136px] flex-col justify-start items-start gap-6 flex ">
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="self-stretch px-4 py-[18px] bg-[#004d49] rounded-[57px] justify-center items-center gap-2.5 inline-flex hover:bg-[#003d3a] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <div className="text-white text-xl font-semibold font-['Inter'] leading-tight">
                        {isSubmitting ? "Submitting..." : "Submit Now"}
                      </div>
                    </button>
                    {submitStatus.message && (
                      <div
                        className={`text-center ${
                          submitStatus.success
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {submitStatus.message}
                      </div>
                    )}
                    <div className="self-stretch px-4 py-[18px] bg-white rounded-lg justify-center items-center gap-2.5 inline-flex">
                      <div className="text-[#222831] text-xl font-semibold font-['Inter'] leading-tight">
                        Live Chat
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
