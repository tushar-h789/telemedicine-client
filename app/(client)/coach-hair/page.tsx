// CoachingBookingForm.tsx

"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import "react-datepicker/dist/react-datepicker.css";
import { CustomCalendar } from "../_components/custom-calender";
import visaImg from "@/public/visa.png";
import Image from "next/image";
import profile from "@/public/img/profile-details/profile.png";
import paymentCard from "@/public/card.png";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Link from "next/link";
import toast from "react-hot-toast";

interface StepProps {
  number: string;
  title: string;
  active: boolean;
  completed: boolean;
}

const Step: React.FC<StepProps> = ({ number, title, active, completed }) => {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`flex items-center justify-center w-6 h-6 rounded-full mb-1 ${
          completed
            ? "bg-emerald-500 text-white"
            : active
            ? "bg-teal-600 text-white"
            : "bg-gray-200 text-gray-400"
        }`}
      >
        {completed ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className=""
          >
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        ) : (
          <span className="text-xs">{number}</span>
        )}
      </div>
      <span
        className={`text-xs ${
          active ? "text-teal-600 font-medium" : "text-gray-500"
        }`}
      >
        {title}
      </span>
    </div>
  );
};

// Custom calendar component to match the design

const CoachingBookingForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    coachId: "",
    name: "",
    duration: "",
    schedule: new Date(),
    message: "",
    paymentMethod: "",
    cardNumber: "",
    expirationDate: "",
    cvv: "",
    firstName: "",
    lastName: "",
    agreed: false,
  });

  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Add new state for validation
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleInputChange = (field: string, value: string | boolean | Date | Date[]) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Validate form data for each step
  const validateStep = (step: number): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.duration) newErrors.duration = "Duration is required";
      if (!formData.schedule) newErrors.schedule = "Schedule is required";
      if (!formData.message.trim()) newErrors.message = "Message is required";
    } else if (step === 2) {
      if (!formData.paymentMethod)
        newErrors.paymentMethod = "Payment method is required";
      if (!formData.cardNumber.trim())
        newErrors.cardNumber = "Card number is required";
      if (!formData.expirationDate?.trim())
        newErrors.expirationDate = "Expiration date is required";
      if (!formData.cvv?.trim()) newErrors.cvv = "CVV is required";
      if (!formData.firstName?.trim())
        newErrors.firstName = "First name is required";
      if (!formData.lastName?.trim())
        newErrors.lastName = "Last name is required";
      if (!formData.agreed)
        newErrors.agreed = "Please agree to save card details";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Update the step transition handlers
  const handleNextStep = (step: number) => {
    if (validateStep(currentStep)) {
      setCurrentStep(step);
      setIsModalOpen(true);
    }
  };

  // Update the regular step change
  const setNextStep = (step: number) => {
    if (validateStep(currentStep)) {
      setCurrentStep(step);
    }
  };

  // Add this function before renderModalContent
  const handleBookingSubmission = async () => {
    try {
      // Format the date to match required format
      const formattedDate = formData.schedule instanceof Date 
        ? formData.schedule.toLocaleDateString('en-US')
        : new Date().toLocaleDateString('en-US');
  
      const bookingData = {
        coachName: formData.name,
        serviceDuration: formData.duration,
        dateAndTime: formattedDate,
        message: formData.message,
        paymentOptions: formData.paymentMethod,
        cardNumber: formData.cardNumber,
        expirationDate: formData.expirationDate,
        cvv: formData.cvv,
        firstName: formData.firstName,
        lastName: formData.lastName
      };
  
      const response = await fetch('http://localhost:8000/api/v1/coachhair', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });
  
      const data = await response.json();
      console.log("data", data);
      
  
      if (data.success) {
        toast.success('Booking confirmed successfully!');
        setCurrentStep(4);
        setIsModalOpen(true);
      } else {
        throw new Error(data.message || 'Failed to confirm booking');
      }
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Failed to confirm booking. Please try again.');
    }
  };

  const renderModalContent = () => {
    switch (currentStep) {
      case 3:
        return (
          <DialogContent className="sm:max-w-[770px] bg-white px-30">
            <div className="space-y-4">
              <Image
                src={profile}
                alt="profile"
                className="w-[157px] h-[157px] mx-auto"
              />
              <div className="">
                <h2 className="text-[#004D49] text-center text-[32px] font-normal dmSerif">
                  Confirm Coach Hiring
                </h2>
                <p className="text-[#58545E] text-center inter font-normal leading-[32px] text-[18px] py-4">
                  Proceed with the payment to hire Coach John? This will confirm
                  your booking for the &apos;Personal Growth Session&apos; on
                  January 25th at 3:00 PM.
                </p>

                <div className="flex justify-center py-16 space-x-2 mx-auto">
                  <Button variant="custom" onClick={() => setCurrentStep(2)}>
                    Back
                  </Button>
                  <Button 
                    variant="custom" 
                    onClick={handleBookingSubmission}
                  >
                    Confirm Payment
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        );

      case 4:
        return (
          <DialogContent className="sm:max-w-[770px] bg-white px-30">
            <div className="space-y-4">
              <Image
                src={paymentCard}
                alt="paymentCard"
                className="w-[100px] h-[100px] mx-auto"
              />
              <div className="">
                <h2 className="text-[#004D49] text-center text-[32px] font-normal dmSerif">
                  Confirm Payment
                </h2>
                <p className="text-[#58545E] text-center inter font-normal leading-[32px] text-[18px] py-4">
                  Your payment has been confirmed. You&apos;re all set for your
                  session with Coach John on January 25th at 3:00 PM. See you
                  then!
                </p>

                <div className="flex justify-center space-x-2">
              
                  <Link href="/">
                    <Button variant="custom">Done</Button>
                  </Link>
                </div>
              </div>
            </div>
          </DialogContent>
        );
      default:
        return null;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="mb-6 inter font-medium text-lg leading-8 text-[#06000F]">
              Enter Requirements
            </h2>
            <div>
              <label
                htmlFor="name"
                className="block text-base font-medium text-gray-700 mb-1"
              >
                Enter Your Name *
              </label>
              <Input
                id="name"
                placeholder="Name"
                className={`w-full ${errors.name ? "border-red-500" : ""}`}
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                required
              />
              {errors.name && (
                <span className="text-red-500 text-sm">{errors.name}</span>
              )}
            </div>

            <div>
              <label
                htmlFor="duration"
                className="block text-base inter font-medium text-[#06000F] mb-1"
              >
                Service Duration *
              </label>
              <Select
                onValueChange={(value) => handleInputChange("duration", value)}
                required
              >
                <SelectTrigger
                  id="duration"
                  className="w-full text-sm text-[#888888]"
                >
                  <SelectValue placeholder="Monthly" />
                </SelectTrigger>
                <SelectContent className="bg-white z-10">
                  <SelectItem value="instant">Instant</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
              {errors.duration && (
                <span className="text-red-500 text-sm">{errors.duration}</span>
              )}
            </div>

            <div>
              <label
                htmlFor="schedule"
                className="block text-base inter font-medium text-[#06000F] mb-1"
              >
                Select your Date & Time *
              </label>
              <div className="relative">
                {showCustomCalendar ? (
                  <CustomCalendar
                    selectedDate={formData.schedule}
                    onChange={(date: Date[]) => handleInputChange("schedule", date)}
                    setShowCustomCalendar={setShowCustomCalendar}
                  />
                ) : (
                  <>
                    <Input
                      id="schedule"
                      placeholder="Select Schedule"
                      className={`w-full pr-10 inter text-base text-[#888888] ${
                        errors.schedule ? "border-red-500" : ""
                      }`}
                      value={formData.schedule.toLocaleString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                      onClick={() => setShowCustomCalendar(true)}
                      readOnly
                    />
                    <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                  </>
                )}
                {errors.schedule && (
                  <span className="text-red-500 text-sm">
                    {errors.schedule}
                  </span>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-base inter font-medium text-[#06000F] mb-1"
              >
                Additional Message...
              </label>
              <Textarea
                id="message"
                placeholder="Message"
                className="w-full h-32"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
              />
              {errors.message && (
                <span className="text-red-500 text-sm">{errors.message}</span>
              )}
            </div>

            <div className="flex justify-end space-x-2 pt-6">
              <Button
                type="button"
                variant="custom"
                onClick={() => setCurrentStep(1)}
              >
                Back
              </Button>
              <Button
                variant="custom"
                className=""
                onClick={() => setNextStep(2)}
              >
                Next
              </Button>
            </div>
          </div>
        );

      case 2:
      case 3:
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="mb-6 inter font-medium text-lg leading-8 text-[#06000F]">
              Payment Information
            </h2>

            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Payment Options *
              </label>
              <Select
                onValueChange={(value) =>
                  handleInputChange("paymentMethod", value)
                }
                required
              >
                <SelectTrigger className="w-full text-sm text-[#888888]">
                  <SelectValue placeholder="Credit & Debit Cards" />
                </SelectTrigger>
                // In the payment options SelectContent
                <SelectContent className="bg-white">
                  <SelectItem value="card">
                    <div className="flex items-center gap-2 text-sm text-[#888888] ">
                      Credit & Debit Cards
                      <Image src={visaImg} alt="Visa" className="h-4" />
                    </div>
                  </SelectItem>
                  <SelectItem value="paypal">
                    <div className="flex items-center gap-2 text-sm text-[#888888] ">
                      PayPal
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.paymentMethod && (
                <span className="text-red-500 text-sm">
                  {errors.paymentMethod}
                </span>
              )}
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Card Number *
              </label>
              <Input
                placeholder="1234 5678 9101 1121"
                value={formData.cardNumber}
                onChange={(e) =>
                  handleInputChange("cardNumber", e.target.value)
                }
              />
              {errors.cardNumber && (
                <span className="text-red-500 text-sm">
                  {errors.cardNumber}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Expiration Date *
                </label>
                <Input
                  placeholder="MM/YY"
                  value={formData.expirationDate}
                  onChange={(e) =>
                    handleInputChange("expirationDate", e.target.value)
                  }
                />
                {errors.expirationDate && (
                  <span className="text-red-500 text-sm">
                    {errors.expirationDate}
                  </span>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  CVV *
                </label>
                <Input
                  placeholder="123"
                  value={formData.cvv}
                  onChange={(e) => handleInputChange("cvv", e.target.value)}
                />
                {errors.cvv && (
                  <span className="text-red-500 text-sm">{errors.cvv}</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  First Name *
                </label>
                <Input
                  placeholder="Omar"
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                />
                {errors.firstName && (
                  <span className="text-red-500 text-sm">
                    {errors.firstName}
                  </span>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Last Name *
                </label>
                <Input
                  placeholder="Faruk"
                  value={formData.lastName}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                />
                {errors.lastName && (
                  <span className="text-red-500 text-sm">
                    {errors.lastName}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4">
              <input
                type="checkbox"
                id="saveCard"
                checked={formData.agreed}
                onChange={(e) => handleInputChange("agreed", e.target.checked)}
                className="rounded border-gray-300"
              />
              <label htmlFor="saveCard" className="text-sm text-gray-600">
                Save card details
              </label>
            </div>

            <div className="flex justify-end space-x-2 pt-6">
              <Button variant="custom" onClick={() => setCurrentStep(1)}>
                Back
              </Button>
              <Button
                variant="custom"
                onClick={() => handleNextStep(3)}
                disabled={!formData.agreed}
                className={`${!formData.agreed ? "cursor-not-allowed" : ""}`}
              >
                Confirm & Pay
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="container px-26 mx-auto p-4">
      <div className="flex justify-between mb-8 relative inter ">
        <Step
          number="01"
          title="Coach Select"
          completed={currentStep > 1}
          active={currentStep === 1}
        />
        <Step
          number="02"
          title="Submit Requirements"
          completed={currentStep > 2}
          active={currentStep === 2}
        />
        <Step
          number="03"
          title="Payment Information"
          completed={currentStep > 3}
          active={currentStep === 3}
        />
        <Step
          number="04"
          title="Confirm & Pay"
          completed={currentStep > 4}
          active={currentStep === 4}
        />

        {/* Progress line */}
        <div className="absolute top-3 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>
        <div
          className="absolute top-3 left-0 h-0.5 bg-[#004D49] -z-10 transition-all duration-300"
          style={{ width: `${(currentStep - 1) * 33.33}%` }}
        ></div>
      </div>

      <Card className="border-gray-200">
        <CardContent className="pt-6">{renderStepContent()}</CardContent>
      </Card>

      <Dialog
        open={isModalOpen && (currentStep === 3 || currentStep === 4)}
        onOpenChange={setIsModalOpen}
      >
        {renderModalContent()}
      </Dialog>
    </div>
  );
};

export default CoachingBookingForm;
