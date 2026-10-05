"use client";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Mail, } from "lucide-react";
import countryList from "react-select-country-list";
import ISO6391 from "iso-639-1";
import authApi from "@/src/redux/features/auth/authApi";
import { toast, Toaster } from "sonner";

 type UserProfileForm = {
  name?: string;
  phone?: string;
  bio?: string;
  age?: number;
  country?: {
    value: string;
  };
  language?: Array<{
    value: string;
  }>;
  profilePicture?: File;
};

const ProfileUpdateDialog = ({
  personalInfoOpen,
  setPersonalInfoOpen,
  oneCoach,
  refetch,
}) => {
  const { register, reset, handleSubmit, setValue, control } = useForm();
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const countryOptions = countryList()
    .getData()
    .map((item) => ({
      label: item.label,
      value: item.label,
    }));

  const languageOption = ISO6391.getAllNames().map((lang) => ({
    label: lang,
    value: lang,
  }));

  const [updateUserInfo] = authApi.useUpdetInfoMutation();

  const handleSubmitForm = async (data:UserProfileForm ) => {
    try {
      const formData = new FormData();

      formData.append("name", data.name || "");
      formData.append("phone_number", data.phone || "");
      formData.append("bio", data.bio || "");
      formData.append("age", data.age?.toString() || "");

      // Country (from react-select)
      formData.append("country", data.country?.value || "");
      // formData.append("location", data.country?.value || "");

      // Language (multi-select)
      if (data.language?.length > 0) {
        data.language.forEach((lang: {value:string}) => {
          formData.append("language[]", lang.value); // Notice the brackets
        });
      } else {
        formData.append("language[]", ""); // Always send key as array (even empty)
        // formData.append("language", "[]"); //also it can be used
      }
      // Avatar
      if (data.profilePicture instanceof File) {
        formData.append("avatar", data.profilePicture);
      }

      const response = await updateUserInfo(formData).unwrap();
      if (response?.success) {
        toast.success(response?.message);
        await refetch(); 
      } else {
        toast.message(response?.message);
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong");
    } finally {
      setPersonalInfoOpen(false);
      handleCancle();
    }
  };
  const [imagePreview, setImagePreview] = useState(``);

  useEffect(() => {
    if (oneCoach?.avatar) {
      setImagePreview(`${imageUrl}/storage/avatar/${oneCoach.avatar}`);
    }
  }, [oneCoach?.avatar]);

  // Handle image change
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
      setValue("profilePicture", file); // save to react-hook-form
    }
  };
  const handleCancle = () => {
    reset();
    setPersonalInfoOpen(false);
  };

  return (
    <div className="w-full ">
      <Dialog open={personalInfoOpen} onOpenChange={setPersonalInfoOpen}>
        {/* <DialogTrigger asChild>
               
                </DialogTrigger> */}
        <DialogContent className="bg-white border-0 overflow-hidden sm:max-w-full md:w-[80%] xl:w-[40%] lg:w-[60%] sm:w-[80%] h-[80vh] ">
          <form
            onSubmit={handleSubmit(handleSubmitForm)}
            className="flex flex-col h-full min-h-0"
          >
            <DialogHeader>
              <DialogTitle
                className="text-xl leading-[150%] dmSerif text-[
#004D49] font-normal text-[#004D49]"
              >
                Edit Personal Information
              </DialogTitle>
              <DialogDescription className="border-b  border-gray-200 pb-3 mr-6">
                Make changes to your profile here. Click update when you&apos;re
                done.
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto pt-4 min-h-0 custom-scrollbar pr-4">
              <div className="flex flex-col items-center mb-4 ">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 mb-1">
                  <label
                    htmlFor="profilePictureImage"
                    className="cursor-pointer block w-full h-full"
                  >
                    <img
                      src={
                        imagePreview
                          ? imagePreview
                          : `${imageUrl}/storage/avatar/${oneCoach?.avatar}`
                      }
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  </label>
                </div>
                <label
                  className={`text-[#004D49] cursor-pointer relative inline-block md:text-base text-sm md:px-4 px-3 lg:py-[10px] py-2 rounded-[10px] font-medium text-center`}
                  htmlFor="profilePictureChange"
                >
                  <span className="flex gap-3 items-center">
                    Change Picture
                  </span>
                </label>
                <input
                  type="file"
                  id="profilePictureImage"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
                <input
                  type="file"
                  id="profilePictureChange"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="name"
                    className="text-sm leading-[150%] text-[#A4A4A4]"
                  >
                    Enter Your Name
                  </Label>
                  <Input
                    id="name"
                    {...register("name")}
                    defaultValue={oneCoach?.name}
                    className="col-span-8 focus-visible:ring-1 ring-[#3ff1f1] focus-visible:ring-offset-0 rounded-lg border border-[#E9E9EA] bg-[#E6EDED80]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="phone"
                    className="text-sm leading-[150%] text-[#A4A4A4]"
                  >
                    Phone
                  </Label>
                  <div className="flex flex-col gap-2">
                    <Input
                      id="phone"
                      type="number"
                      {...register("phone")}
                      defaultValue={oneCoach?.phone_number}
                      className="focus-visible:ring-1 ring-[#3ff1f1] focus-visible:ring-offset-0 rounded-lg border border-[#E9E9EA] bg-[#E6EDED80]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="aboutMe"
                    className="text-sm leading-[150%] text-[#A4A4A4]"
                  >
                    About Me
                  </Label>
                  <textarea
                    id="bio"
                    {...register("bio")}
                    defaultValue={`${
                      oneCoach?.bio
                        ? oneCoach?.bio
                        : "I'm Jerome Bell, a certified wellness coach with 8years of experience helping individuals like you lead healthier, more balanced lives. My approach combines proven techniques..."
                    } `}
                    className="col-span-8 h-24 p-2  ring-[#3ff1f1] focus-visible:ring-1 focus-visible:ring-offset-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#004D49] rounded-lg border border-[#E9E9EA] bg-[#E6EDED80]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="email"
                    className="text-sm leading-[150%] text-[#A4A4A4]"
                  >
                    Email
                  </Label>
                  <div className="col-span-8 relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      disabled
                      value={oneCoach?.email}
                      className="pl-10 focus-visible:ring-1 ring-[#3ff1f1] focus-visible:ring-offset-0  rounded-lg border border-[#E9E9EA] bg-[#E6EDED80]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="location"
                    className="text-sm leading-[150%] text-[#A4A4A4]"
                  >
                    Location
                  </Label>
                  <div className="col-span-8 relative cursor-pointer">
                    {/* <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" /> */}
                    {/* <Input
                    id="location"
                    {...register("location")}
                    placeholder="At least 8 characters"
                    className="pl-10 focus-visible:ring-1 ring-[#3ff1f1] focus-visible:ring-offset-0 rounded-lg border border-[#E9E9EA] bg-[#E6EDED80]"
                  /> */}
                    <Controller
                      name="country"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={countryOptions}
                          placeholder="Select Country"
                          className="text-sm cursor-pointer"
                          styles={{
                            control: (base) => ({
                              ...base,
                              backgroundColor: "#E6EDED80",
                              borderColor: "#E9E9EA",
                              borderRadius: "8px",
                            }),
                          }}
                        />
                      )}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="language"
                    className="text-sm leading-[150%] text-[#A4A4A4]"
                  >
                    Language
                  </Label>
                  <Controller
                    name="language"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={languageOption}
                        placeholder={`${oneCoach?.language ? oneCoach?.language?.join(", ") : " Select your language"} `}
                        className="text-sm"
                        isMulti
                        styles={{
                          control: (base) => ({
                            ...base,
                            backgroundColor: "#E6EDED80",
                            borderColor: "#E9E9EA",
                            borderRadius: "8px",
                          }),
                        }}
                      />
                    )}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="age"
                    className="text-sm leading-[150%] text-[#A4A4A4]"
                  >
                    Age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    {...register("age")}
                    defaultValue={oneCoach?.age}
                    className="col-span-8 focus-visible:ring-1 ring-[#3ff1f1] focus-visible:ring-offset-0 rounded-lg border border-[#E9E9EA] bg-[#E6EDED80]"
                  />
                </div>
              </div>
            </div>

            <DialogFooter className="py-4 px-4 flex justify-end gap-2 mr-2">
              <Button
                onClick={handleCancle}
                className=" bg-red-600 shadow-none hover:bg-red-500 text-white cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className=" bg-[#004D49] cursor-pointer shadow-none hover:bg-[#004D49]/90 text-white"
              >
                Update
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Toaster position="top-right" richColors />
    </div>
  );
};

export default ProfileUpdateDialog;
