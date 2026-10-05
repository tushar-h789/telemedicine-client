// RequirementsForm.tsx
"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Calendar } from "lucide-react";
import CustomCalendar from "../../_components/_custom-calender/custom-calender";
import { useParams, useRouter } from "next/navigation";
import { useGetHireCoachDetailsQuery } from "@/src/redux/api/allCoachApi";
import { Button } from "@/components/ui/button";
import { useAppointmentCreateMutation } from "@/src/redux/features/appointment/appointment";

interface AppointmentFormData {
  name: string;
}


export default function RequirementsForm() {
  const router = useRouter();
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const { id } = useParams();
  const { data: coachDetails, refetch } = useGetHireCoachDetailsQuery(id);
  const coach = coachDetails?.data;
  const [appointmentCreate, { isLoading }] = useAppointmentCreateMutation();

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [formData, setFormData] = useState({
    schedule: new Date(),
    scheduleStart: new Date(),
    scheduleEnd: new Date(),
    scheduleTimeRange: "",
    slotId: "",
    questions: [] as string[],
    answers: [] as string[],
    serviceId: "",
    scheduleId: "",
  });

  useEffect(() => {
    if (coach) {
      const coachId = Array.isArray(id) ? id[0] : id.toString();
      const duration = `${coach.duration} Minutes (${coach.schedules[0]?.startTime} - ${coach.schedules[0]?.endTime})`;
      const frequency = coach.schedules[0]?.frequency || "";
      const questions = coach.questions || [];
      const answers = Array(questions.length).fill("");

      setFormData((prev) => ({
        ...prev,
        questions,
        answers,
        serviceId: coach.id,
        scheduleId: coach.schedules?.[0]?.id || "",
      }));

      setValue("coachId", coachId);
      setValue("duration", duration);
      setValue("frequency", frequency);
    }
  }, [coach, id, setValue]);

  const onSubmit = async (data:AppointmentFormData) => {
    const payload = {
      serviceId: formData.serviceId,
      scheduleId: formData.scheduleId,
      slotId: formData.slotId,
      personalInfo: {
        fullName: data.name,
      },
      questionAnswers: formData.answers,
    };
    try {
      const res = await appointmentCreate(payload).unwrap();
      if (res) {
        const appointmentId = res?.id;
        const price = res?.service?.price;
        if (!appointmentId || !price) {
          throw new Error("Missing appointment ID or price");
        }
        router.push(`/payment?appointmentId=${appointmentId}&slotId=${formData.slotId}&price=${price}`);
      }
      refetch();
    } catch (err) {
      const msgCandidate = err?.data?.message?.message;
      alert(msgCandidate);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 max-w-6xl mx-auto my-20 bg-white shadow p-4 "
    >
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
          className={`w-full focus:outline-none ${
            errors.name ? "border-red-500" : ""
          }`}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && (
          <span className="text-red-500 text-sm">
            {String(errors.name.message)}
          </span>
        )}
      </div>

      <InputField
        id="frequency"
        label="Select Service *"
        register={register}
        disabled
      />
      <InputField
        id="duration"
        label="Duration *"
        register={register}
        disabled
      />

      <div>
        <label
          htmlFor="schedule"
          className="block text-base font-medium text-[#06000F] mb-1"
        >
          Select your Date & Time *
        </label>
        <div className="relative">
          {showCustomCalendar ? (
            <CustomCalendar
              selectedDate={formData.schedule}
              onChange={(date, timeSlots) => {
                const slot = timeSlots?.[0] as {
                  startTime: Date;
                  endTime: Date;
                  id?: string;
                  slotId?: string;
                };
                if (slot) {
                  setFormData((prev) => ({
                    ...prev,
                    schedule: date,
                    scheduleStart: slot.startTime,
                    scheduleEnd: slot.endTime,
                    scheduleTimeRange: `${slot.startTime.toLocaleTimeString()} - ${slot.endTime.toLocaleTimeString()}`,
                    slotId: slot.id || slot.slotId || "",
                  }));
                } else {
                  setFormData((prev) => ({ ...prev, schedule: date }));
                }
              }}
              setShowCustomCalendar={setShowCustomCalendar}
              coach={coach || {}}
            />
          ) : (
            <>
              <Input
                id="schedule"
                placeholder="Select Schedule"
                className={`w-full pr-10 inter text-base text-[#888888] ${
                  errors.schedule ? "border-red-500" : ""
                }`}
                value={
                  typeof formData.scheduleTimeRange === "string" &&
                  formData.scheduleTimeRange
                    ? `${formData.schedule.toLocaleDateString()} ${
                        formData.scheduleTimeRange
                      }`
                    : "Select Schedule"
                }
                onClick={() => setShowCustomCalendar(true)}
                readOnly
              />
              <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
            </>
          )}
        </div>
        <div className="text-xs text-gray-500 mt-1">
          Selected slot ID: {formData.slotId || "None"}
        </div>
      </div>
      <div>
        {formData.questions.length > 0 && (
          <div>
            <label className="block text-base font-medium text-gray-700 mb-1">
              Please answer a few quick questions *
            </label>
            {formData.questions.map((question, index) => (
              <Input
                key={index}
                id={`question-${index}`}
                placeholder={question}
                className="w-full mt-2"
                value={formData.answers[index]}
                onChange={(e) => {
                  const updatedAnswers = [...formData.answers];
                  updatedAnswers[index] = e.target.value;
                  setFormData((prev) => ({
                    ...prev,
                    answers: updatedAnswers,
                  }));
                }}
              />
            ))}
          </div>
        )}
      </div>
      <div className="pt-4 flex justify-end">
        <Button
          type="submit"
          className="w-fit bg-[#004d49] text-white cursor-pointer hover:brightness-125 duration-300"
          disabled={isLoading}
        >
          {isLoading ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </form>
  );
}

function InputField({
  id,
  label,
  register,
  disabled = false,
}: {
  id: string;
  label: string;
  register: ReturnType<typeof useForm>["register"];
  disabled?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-base font-medium text-gray-700 mb-1"
      >
        {label}
      </label>
      <Input id={id} className="w-full" {...register(id)} disabled={disabled} />
    </div>
  );
}
