"use client";

import { Upload } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast, Toaster } from "sonner";

const dayOptions = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const CreateCoachService: React.FC = () => {
  const initialFormState = {
    service_provider_name: "",
    descriptions: "",
    schedules: [
      {
        date: "",
        startTime: "",
        endTime: "",
        frequency: "DAILY",
        days_ofweek: [] as string[],
      },
    ],
    category: "",
    certification: "",
    certificates: [] as File[],
    duration: "",
    price: "",
    total_slot: "",
    questions: [""],
    thumbnail: null as File | null,
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleScheduleChange = (
    index: number,
    field: string,
    value: string | Date | null
  ) => {
    const updatedSchedules = [...formData.schedules];
  
    if (field === "date" || field === "startTime" || field === "endTime") {
      updatedSchedules[index][field] =
        value instanceof Date ? value.toISOString() : "";
    } else {
      updatedSchedules[index][field] = value as string;
    }
  
    setFormData({ ...formData, schedules: updatedSchedules });
  };

  const handleDayCheckbox = (index: number, day: string, checked: boolean) => {
    const updatedSchedules = [...formData.schedules];
    let days = updatedSchedules[index].days_ofweek || [];
    days = checked ? [...days, day] : days.filter((d) => d !== day);
    updatedSchedules[index].days_ofweek = days;
    setFormData({ ...formData, schedules: updatedSchedules });
  };

  const handleQuestionChange = (index: number, value: string) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions[index] = value;
    setFormData({ ...formData, questions: updatedQuestions });
  };

  const addQuestion = () => {
    setFormData({ ...formData, questions: [...formData.questions, ""] });
  };

  const removeQuestion = (index: number) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions.splice(index, 1);
    setFormData({ ...formData, questions: updatedQuestions });
  };

  const bearerToken = localStorage.getItem("token");
  console.log(formData.thumbnail);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = new FormData();

    payload.append("service_provider_name", formData.service_provider_name);
    payload.append("descriptions", formData.descriptions);
    payload.append("certification", formData.certification);
    payload.append("duration", formData.duration);
    payload.append("price", Number(formData.price).toString());
    payload.append("category", formData.category);
    payload.append("total_slot", formData.total_slot);
    const formattedSchedules = formData.schedules.map((schedule) => ({
      ...schedule,
      startTime: schedule.startTime
        ? new Date(schedule.startTime).toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
        : "",
      endTime: schedule.endTime
        ? new Date(schedule.endTime).toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
        : "",
    }));

    payload.append("schedules", JSON.stringify(formattedSchedules));

    payload.append("questions", JSON.stringify(formData.questions));

    formData.certificates.forEach((file) => {
      payload.append("certificates", file);
    });

    if (formData.thumbnail) {
      payload.append("thumbnail", formData.thumbnail);
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/service/create`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${bearerToken}`,
          },
          body: payload,
        }
      );
      
      const data = await res.json();
     if(data?.success){
       toast.success("Service created successfully!")
     }else{
      toast.message(data?.message)
     }

    } catch (err) {
      console.error("❌ Error:", err);
      toast.error("Something went wrong!");
    } finally {
      setFormData(initialFormState);
    }
  };
  const router = useRouter();

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full min-h-screen bg-gray-100 py-10 px-4 sm:px-6 md:px-8 lg:px-10"
    >
      <div className=" max-w-[1044px] mx-auto p-5  bg-white shadow-md rounded-lg space-y-6">
        {/* Name */}
        <h3 className="text-[#004D49] md:text-[32px] text-2xl leading-[130%] dmSerif mb-7">
          Fill up This Information
        </h3>
        <div>
          <label className="block text-[#06000F] mb-4 font-medium leading-[160%] text-base">
            Service Name
          </label>
          <input
            type="text"
            name="service_provider_name"
            value={formData.service_provider_name}
            onChange={handleInputChange}
            placeholder="Enter your service name"
            className="w-full px-5 py-3 border-0  focus:outline-0 rounded-[8px] bg-[#E6EDED4D]"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-[#06000F] mb-4 font-medium leading-[160%] text-base">
            Description
          </label>
          <textarea
            name="descriptions"
            value={formData.descriptions}
            onChange={handleInputChange}
            placeholder="Describe your service"
            rows={4}
            className="w-full px-5 py-3 rounded-[8px] bg-[#E6EDED4D] focus:outline-0 border-0"
            required
          ></textarea>
        </div>

        <div>
          <label className="block text-[#06000F] mb-4 font-medium leading-[160%] text-base">
            Thumbnail:
          </label>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#E9E9EA] rounded-[8px] p-10 bg-[#E6EDED] cursor-pointer hover:border-[#004D49] transition-colors">
            <span className="flex flex-col gap-3 items-center text-[#4A4C56] text-xl font-medium leading-[130%]">
              {" "}
              <Upload size={16} /> Upload your Thumbnail{" "}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setFormData((prev) => ({
                    ...prev,
                    thumbnail: e.target.files![0],
                  }));
                }
              }}
              className="hidden"
            />
          </label>
          {formData.thumbnail && (
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium">Preview:</p>
              <Image
                src={URL.createObjectURL(formData.thumbnail)}
                alt="Thumbnail preview"
                className="h-40 object-cover rounded-md"
                width={100}
                height={100}
              />
            </div>
          )}
        </div>

        {formData.schedules.map((schedule, index) => (
          <div key={index} className="border-0 rounded-md ">
            <div>
              <h3 className="text-[#004D49] text-2xl leading-[130%] dmSerif mb-6">
                Service Type
              </h3>
              <div className="flex items-center space-x-6">
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`frequency-${index}`}
                    value="DAILY"
                    checked={schedule.frequency === "DAILY"}
                    onChange={(e) =>
                      handleScheduleChange(index, "frequency", e.target.value)
                    }
                    className="accent-[#004D49] w-5 h-5 cursor-pointer" // match green theme if needed
                  />
                  <span className="text-base font-medium leading-[160%] ">
                    Daily
                  </span>
                </label>

                <label className="inline-flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`frequency-${index}`}
                    value="MONTHLY"
                    checked={schedule.frequency === "MONTHLY"}
                    onChange={(e) =>
                      handleScheduleChange(index, "frequency", e.target.value)
                    }
                    className="accent-[#004D49] w-5 h-5 cursor-pointer"
                  />
                  <span className="text-base font-medium leading-[160%]">
                    Monthly
                  </span>
                </label>
              </div>
              {schedule.frequency === "MONTHLY" && (
                <div className="mt-6">
                  <label className="block text-base leading-[160%] text-[#06000F] inter mb-4">
                    Select Available Days
                  </label>
                  <div className="flex flex-wrap gap-4">
                    {dayOptions.map((day) => (
                      <label
                        key={day}
                        className="flex items-center gap-2 bg-[#004D49] cursor-pointer text-white px-3 py-2 rounded-md"
                      >
                        <input
                          type="checkbox"
                          checked={schedule.days_ofweek?.includes(day)}
                          className=" accent-[#004D49] text-white w-4 h-4"
                          onChange={(e) =>
                            handleDayCheckbox(index, day, e.target.checked)
                          }
                        />
                        {day}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {/* Schedules */}
        <div>
          <h3 className="text-[#004D49] text-2xl leading-[130%] dmSerif mb-6 md:mt-10 mt-6">
            Available Date & Time{" "}
          </h3>
          {formData.schedules.map((schedule, index) => (
            <div
              key={index}
              className="mb-6 p-4 border-0 rounded-md bg-gray-50 space-y-4"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#06000F] mb-2 font-medium leading-[160%] text-base">
                    Start Date
                  </label>
                  
                  <DatePicker
                    selected={schedule.date ? new Date(schedule.date) : null}
                    onChange={(date : Date | null) => {
                      if (date instanceof Date) {
                        handleScheduleChange(index, "date", date);
                      }
                    }}
                    // selectsMultiple
                    placeholderText="Select date"
                    wrapperClassName="w-full"
                    className=" border-0 bg-white block !w-full  px-5 py-3   focus:outline-0 rounded-[8px]"
                    dateFormat="yyyy-MM-dd"
                    minDate={new Date()}
                  />
                </div>
                <div>
                  <label className="block text-[#06000F] mb-2 font-medium leading-[160%] text-base">
                    Duration
                  </label>
                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="Max Duration 60 Minutes"
                    className=" border-0 bg-white block !w-full  px-5 py-3   focus:outline-0 rounded-[8px]"
                  />
                </div>
              </div>

              <h2 className="block text-[#06000F] mb-2 font-medium leading-[160%] text-base">
                Time Range:
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <DatePicker
                    selected={
                      schedule.startTime ? new Date(schedule.startTime) : null
                    }
                    onChange={(time:Date | null) => {
                      if (time instanceof Date) {
                        handleScheduleChange(index, "startTime", time);
                      }
                    }}
                    // selectsMultiple
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={15}
                    timeCaption="Time"
                    dateFormat="HH:mm"
                    placeholderText="Start Time"
                    className=" border-0 bg-white block !w-full  px-5 py-3   focus:outline-0 rounded-[8px]"
                    wrapperClassName="w-full"
                  />
                </div>
                <div>
                  <DatePicker
                    selected={
                      schedule.endTime ? new Date(schedule.endTime) : null
                    }
                    onChange={(time: Date | null) => {
                      if (time instanceof Date) {
                        handleScheduleChange(index, "endTime", time);
                      }
                    }}
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={15}
                    timeCaption="Time"
                    dateFormat="HH:mm"
                    placeholderText="End time"
                    className=" border-0 bg-white block !w-full  px-5 py-3   focus:outline-0 rounded-[8px]"
                    wrapperClassName="w-full"
                  />
                </div>
              </div>

              {/* <div>
                <label className="block text-md mb-1">Frequency</label>
                <select
                  value={schedule.frequency}
                  onChange={(e) =>
                    handleScheduleChange(index, "frequency", e.target.value)
                  }
                  className="w-full px-3 py-2 border-0 rounded bg-white"
                >
                  <option value="DAILY">DAILY</option>
                  <option value="MONTHLY">MONTHLY</option>
                </select>
              </div> */}

              {/* {schedule.frequency === "MONTHLY" && (
                <div>
                  <label className="block text-md mb-2">Days of the Week</label>
                  <div className="grid grid-cols-3 gap-2">
                    {dayOptions.map((day) => (
                      <label key={day} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={schedule.days_ofweek?.includes(day)}
                          onChange={(e) =>
                            handleDayCheckbox(index, day, e.target.checked)
                          }
                        />
                        {day}
                      </label>
                    ))}
                  </div>
                </div>
              )} */}
            </div>
          ))}
        </div>

        {/* Certificate Upload */}
        <h2 className="text-[#004D49] md:text-[32px] text-2xl leading-[130%] dmSerif mb-7 mt-10">
          Add Certificate and describe yourself
        </h2>
        <div>
          <label className="block text-[#06000F] mb-2 font-medium leading-[160%] text-base">
            Certificate Images (Upload Multiple)
          </label>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#E9E9EA] rounded-[8px] p-10 bg-[#E6EDED] cursor-pointer hover:border-[#004D49] transition-colors">
            <span className="flex flex-col gap-3 items-center text-[#4A4C56] text-xl font-medium leading-[130%]">
              <Upload size={16} /> Upload Your Certificates
            </span>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => {
                if (e.target.files) {
                  setFormData((prev) => ({
                    ...prev,
                    certificates: Array.from(e.target.files),
                  }));
                }
              }}
              className="hidden"
            />
          </label>

          {/* Selected File Count */}
          {/* {formData.certificates.length > 0 && (
            <div className="mt-2 text-sm text-gray-600 text-center">
              {formData.certificates.length} certificate(s) selected
            </div>
          )} */}
          {formData.certificates.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium">Preview:</p>
              <div className="flex gap-4 flex-wrap">
                {formData.certificates.map((file, index) => (
                  <Image
                    key={index}
                    src={URL.createObjectURL(file)}
                    alt={`Certificate ${index + 1}`}
                    className="h-40 object-cover rounded-md"
                    width={100}
                    height={100}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        {/* Certification */}
        <div>
          <label className="block text-[#06000F] mb-2 font-medium leading-[160%] text-base">
            Certification (title)
          </label>
          <input
            type="text"
            name="certification"
            value={formData.certification}
            onChange={handleInputChange}
            placeholder="e.g. Certified Nutritionist"
            className="w-full px-5 py-3 border-0  focus:outline-0 rounded-[8px] bg-[#E6EDED4D]"
          />
        </div>

        {/* Category Dropdown */}
        <div>
          <h3 className="text-[#004D49] text-2xl leading-[130%] dmSerif mb-4 md:mt-10 mt-6">
            Category
          </h3>
          <div className="relative w-full">
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full appearance-none px-5 py-3 rounded-[8px] bg-[#E6EDED4D] focus:outline-0 border-0 pr-10 cursor-pointer"
              required
            >
              <option value="" disabled>
                Select category
              </option>
              <option value="Financial Coach">Financial Coach</option>
              <option value="Life Coach">Life Coach</option>
              <option value="Nutrition Coach">Nutrition Coach</option>
              <option value="Wellness Coach">Wellness Coach</option>
            </select>

            {/* Custom Icon */}
            <div
              className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 transition-transform duration-300 `}
            >
              {/* SVG chevron */}
              <svg
                className="w-5 h-5 text-gray-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  d="M5.25 7.5l4.5 4.5 4.5-4.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* ✅ Thumbnail Upload */}
        {/* <div>
          <label className="block text-lg text-[#06000F] mb-2">
            Thumbnail Image
          </label>
          <input
            type="file"
            accept="image/*"
            className="w-full px-4 py-2 border-0 rounded bg-gray-100"
          />
          {formData.thumbnail && (
            <div className="mt-2 text-sm text-gray-600">
              Selected: {formData.thumbnail.name}
            </div>
          )}
        </div> */}

        {/* Duration */}

        {/* Price */}
        <div>
          <label className="block text-[#06000F] mb-2 font-medium leading-[160%] text-base">
            Price ($)
          </label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            placeholder="Enter service price"
            className="w-full px-5 py-3 border-0  focus:outline-0 rounded-[8px] bg-[#E6EDED4D]"
          />
        </div>

        {/* Total Slot */}
        <div>
          <label className="block text-[#06000F] mb-2 font-medium leading-[160%] text-base">
            Total Slot
          </label>
          <input
            type="number"
            name="total_slot"
            value={formData.total_slot}
            onChange={handleInputChange}
            placeholder="Enter total slot number"
            className="w-full px-5 py-3 border-0  focus:outline-0 rounded-[8px] bg-[#E6EDED4D]"
          />
        </div>

        {/* Questions Section */}
        <div>
          <label className="block text-[#06000F] mb-2 font-medium leading-[160%] text-base">
            Questions
          </label>
          {formData.questions.map((question, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={question}
                onChange={(e) => handleQuestionChange(index, e.target.value)}
                placeholder={`Question ${index + 1}`}
                className="w-full px-5 py-3 border-0  focus:outline-0 rounded-[8px] bg-[#E6EDED4D]"
              />
              {formData.questions.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeQuestion(index)}
                  className="text-red-500 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addQuestion}
            className="px-4 py-2 bg-[#004D49] text-white rounded cursor-pointer"
          >
            + Add Question
          </button>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <div className="text-right">
            <button
              type="reset"
              onClick={() => router.push("/dashboard")}
              className="border-[#004D49] border text-base  font-medium text-[#004D49] px-6 py-2 rounded-[6px] hover:bg-[#004D49] hover:text-white hover:border-transparent cursor-pointer"
            >
              Back
            </button>
          </div>
          <div className="text-right">
            <button
              type="submit"
              className="border-[#004D49] border text-base  font-medium text-[#004D49] px-6 py-2 rounded-[6px] hover:bg-[#004D49] hover:text-white hover:border-transparent cursor-pointer"
            >
              Create
            </button>
          </div>
        </div>
      </div>
      <Toaster richColors position="top-right" />
    </form>
  );
};

export default CreateCoachService;
