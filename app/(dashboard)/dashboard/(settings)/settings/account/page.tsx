"use client";

import { useEffect, useState } from "react";
import { AiOutlineGlobal } from "react-icons/ai";
import { BiUser } from "react-icons/bi";
import { FaAngleDown } from "react-icons/fa6";
import { Upload } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import authApi from "@/src/redux/features/auth/authApi";
import { toast, Toaster } from "sonner";

import countryList from "react-select-country-list";
import Image from "next/image";

export default function Account() {
  const originalUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;
  const [imgUrl, setImageUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [avatar, setAvatar] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [banner, setBanner] = useState("");
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [number, setNumber] = useState<string | number>("");
  const [openCountry, setOpenCountry] = useState(false);
  const [activeButton, setActiveButton] = useState(false);
  const [bio, setBio] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<{
    label: string;
    value: string;
  } | null>(null);
  const [initialData, setInitialData] = useState(null);

  const countries = countryList().getData();

  const { data, isLoading, refetch } = authApi.useMeQuery(undefined);
  const userData = data?.['data'] || null;
  const [updateUserInfo] = authApi.useUpdetInfoMutation();

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (userData && data['success'] && !initialized) {
      const countryFromApi = countries.find(
        (c) => c.value === userData.country
      );
      const initData = {
        avatar: userData?.avatar || "",
        age: userData?.age || "",
        gender: userData?.gender || "",
        city: userData?.city || "",
        address: userData?.address || "",
        number: userData?.phone_number || "",
        country: countryFromApi || null,
        banner: userData?.banner || "",
      };

      console.log(initData);

      setAvatar(initData.avatar);
      setBanner(initData.banner);
      setAge(initData.age);
      setGender(initData.gender);
      setCity(initData.city);
      setAddress(initData.address);
      setNumber(initData.number);
      setSelectedCountry(initData.country);
      setInitialData(initData);
      setInitialized(true);

      const fullUrl = `${originalUrl}/public/storage/avatar/${initData.avatar}`;
      const fullUrlBanner = `${originalUrl}/public/storage/banner/${initData.banner}`;

      setImageUrl(fullUrl);
      setBannerUrl(fullUrlBanner);
    }
  }, [data, initialized]);

  if (isLoading || !initialized) {
    return <p className="text-center">Loading user information...</p>;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }
      if (bannerFile) {
        formData.append("banner", bannerFile);
      }

      formData.append("age", age);
      formData.append("gender", gender);
      formData.append("address", address);
      formData.append("country", selectedCountry?.value || "");
      formData.append("city", city);
      formData.append("phone_number", number.toString());

      const response = await updateUserInfo(formData).unwrap(); // Make sure your API supports FormData

      if (response.success) {
        toast.success(response.message);
        setActiveButton(false);
        refetch();
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong");
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveButton(true);
  };

  const resetForm = () => {
    if (initialData) {
      setAvatar(initialData.avatar);
      setAvatarFile(null); // Reset file
      setAge(initialData.age);
      setGender(initialData.gender);
      setCity(initialData.city);
      setAddress(initialData.address);
      setNumber(initialData.number);
      setSelectedCountry(initialData.country);
      setActiveButton(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setAvatar(URL.createObjectURL(file)); // Preview image
    }
  };
  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBannerFile(file);
      setBanner(URL.createObjectURL(file)); // Preview image
    }
  };

  return (
    <div className="inter">
      <form onSubmit={handleSubmit}>
        <div className="lg:mb-8 md:mb-6 mb-4 flex justify-between">
          <div>
            <h2 className="md:text-lg font-bold text-[#004D49]">Settings</h2>
            <p className="text-sm text-gray-500">
              Customize until it matches your workflows
            </p>
          </div>
          <div className="flex md:gap-[14px] gap-2">
            <button
              type="button"
              onClick={resetForm}
              className="md:px-[24px] md:text-base text-sm px-2 cursor-pointer md:py-3 py-1  md:w-[148px] md:h-[50px] h-[32px] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[10px] font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="md:px-[24px] md:text-base text-sm px-4 cursor-pointer md:py-3 py-1 md:w-[148px] md:h-[50px] h-[32px] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[10px] font-medium"
            >
              Save
            </button>
          </div>
        </div>

        <header className="border-b  border-[#DCE4E8] pb-[24px]">
          <h2 className="lg:text-[24px] md:text-xl text-lg leading-[150%] dmSerif ">
            Account
          </h2>
          <p className="text-[14px] font-medium  leading-[160%] text-[#A4A4A4]">
            Update your business persona
          </p>
        </header>
        <div>
          {/* Business Details */}
          <div className="flex flex-col  border-b border-[#DCE4E8] md:gap-6 gap-3 mt-6">
            <div className="flex justify-between items-center">
              <h5 className="text-[16px] leading-[160%] text-[#1E1E1E] font-medium">
                Profile Details
              </h5>
              <div>
                <button
                  onClick={handleEdit}
                  className={`lg:px-[24px] md:text-base text-sm  md:px-4 px-4 cursor-pointer lg:py-3 py-2 md:w-[148px] md:h-[50px] border border-[#004D49] hover:bg-[#004D49] hover:text-white hover:border-green-300 text-[#004D49] rounded-[10px] font-medium ${
                    activeButton && "bg-[#004D49] text-white"
                  } `}
                >
                  Edit
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              {/* profile upload  */}
              <div className="flex  flex-col gap-1">
                <div>
                  <h3 className="text-[16px] leading-[160%] text-[#1E1E1E] font-medium">
                    Profile{" "}
                  </h3>
                </div>
                <div className="flex items-center md:gap-6 gap-4">
                  <div className="w-[56px] h-[56px]">
                    <Image
                      src={avatarFile ? avatar : imgUrl}
                      alt="avatar"
                      width={100}
                      height={100}
                      className=" object-cover h-full w-full rounded-full"
                      crossOrigin="anonymous"
                      unoptimized
                    />
                  </div>
                  <div className="flex md:gap-[14px] gap-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <label
                            className={`${
                              activeButton
                                ? "hover:bg-[#004D49] hover:text-white text-[#004D49] cursor-pointer"
                                : "text-[#004D49]"
                            } relative  md:text-base text-sm md:px-4 px-3 lg:py-[10px] py-2  border border-[#DCE4E8] rounded-[10px] font-medium inline-block text-center `}
                          >
                            <span className="flex gap-3 items-center">
                              {" "}
                              <Upload size={16} /> Upload new{" "}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className={`absolute inset-0 w-full h-full opacity-0 ${
                                activeButton ? "cursor-pointer" : " "
                              } `}
                              disabled={!activeButton}
                            />
                          </label>
                        </TooltipTrigger>

                        {!activeButton && (
                          <TooltipContent
                            side="top"
                            align="start"
                            className="text-[#004D49]"
                          >
                            Active the edit button to upload new Content
                          </TooltipContent>
                        )}
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
              </div>

              {/* banner upload  */}
              {userData?.type === "coach" && (
                <div className="flex md:flex-row flex-col justify-between md:items-center gap-3">
                  <div className="flex flex-col gap-1">
                    <div>
                      <h3 className="text-[16px] leading-[160%] text-[#1E1E1E] font-medium">
                        Banner
                      </h3>
                    </div>
                    <div className="flex items-center md:gap-6 gap-4">
                      <div className="w-[100px] ">
                        <Image
                          src={bannerFile ? banner : bannerUrl}
                          alt="avatar"
                          width={100}
                          height={100}
                          className=" object-cover h-full w-full rounded-md"
                          crossOrigin="anonymous"
                          unoptimized
                        />
                      </div>
                      <div className="flex md:gap-[14px] gap-2">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <label
                                className={`${
                                  activeButton
                                    ? "hover:bg-[#004D49] hover:text-white text-[#004D49] cursor-pointer"
                                    : "text-[#004D49]"
                                } relative inline-block  md:text-base text-sm md:px-4 px-3 lg:py-[10px] py-2 border border-[#DCE4E8] rounded-[10px] font-medium  text-center`}
                              >
                                <span className="flex gap-3 items-center">
                                  {" "}
                                  <Upload size={16} /> Upload new{" "}
                                </span>

                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleBannerChange}
                                  className={`absolute inset-0 w-full h-full opacity-0 ${
                                    activeButton ? "cursor-pointer" : " "
                                  } `}
                                  disabled={!activeButton}
                                />
                              </label>
                            </TooltipTrigger>

                            {!activeButton && (
                              <TooltipContent
                                side="top"
                                align="start"
                                className="text-[#004D49]"
                              >
                                Active the edit button to upload new Content
                              </TooltipContent>
                            )}
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>
                  </div>
                  <div className="coolinput md:w-[49%]">
                    <label
                      className={`text  ${
                        activeButton ? "text-black/80 " : "text-[#A4A4A4]"
                      } `}
                      htmlFor="input"
                    >
                      Add Bio
                    </label>
                    <input
                      className={` px-5 py-[17px]  rounded-[10px] md:text-base text-sm ${
                        activeButton
                          ? "border-black/60 text-black/60 border focus:outline-none"
                          : "text-[#A4A4A4] border border-[#DCE4E8] "
                      }`}
                      name="bio"
                      value={bio}
                      placeholder="Write About You"
                      onChange={(e) => setBio(e.target.value)}
                      disabled={!activeButton}
                      type="text"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex md:flex-row flex-col md:gap-6 gap-3 md:pb-6 pb-6">
              <div className="coolinput w-full">
                <label
                  className={`text  ${
                    activeButton ? "text-black/80 " : "text-[#A4A4A4]"
                  } `}
                  htmlFor="input"
                >
                  Contact Number
                </label>
                <input
                  className={` px-5 py-[17px]  rounded-[10px] md:text-base text-sm ${
                    activeButton
                      ? "border-[#004d49] text-black/60 border focus:outline-none"
                      : "text-[#A4A4A4] border border-[#DCE4E8] "
                  }`}
                  name="number"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  disabled={!activeButton}
                  type="text"
                />
              </div>
              <div className="coolinput w-full">
                <label className={` text text-[#A4A4A4] `} htmlFor="input">
                  Email Address
                </label>
                <input
                  className="input text-[#A4A4A4] md:text-base text-sm"
                  name="input"
                  placeholder={userData?.email}
                  type="email"
                  disabled
                />
              </div>
            </div>
          </div>
          {/* Contact Details */}
          <div className="flex flex-col md:gap-5 gap-3">
            <h5 className="text-[16px] leading-[160%] text-[#1E1E1E] font-medium md:mt-6 mt-4">
              Personal Details
            </h5>

            <div className="md:flex md:flex-row flex-col md:gap-6 gap-3 md:pb-6 pb-2">
              <div className="coolinput w-full">
                <label
                  className={`text  ${
                    activeButton ? "text-black/80 " : "text-[#A4A4A4]"
                  } `}
                  htmlFor="input"
                >
                  Age
                </label>
                <input
                  className={` px-5 py-[17px]  rounded-[10px] md:text-base text-sm ${
                    activeButton
                      ? "border-[#004d49] text-black/60 border focus:outline-none"
                      : "text-[#A4A4A4] border border-[#DCE4E8] "
                  }`}
                  name="age"
                  disabled={!activeButton}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={age}
                  type="number"
                />
              </div>

              <div className="w-full coolinput">
                <label
                  className={`text  ${
                    activeButton ? "text-black/80 " : "text-[#A4A4A4]"
                  } `}
                  htmlFor="input"
                >
                  Gender
                </label>
                <div
                  className={`flex h-[60px] border ${
                    activeButton
                      ? "text-black/80  border-[#004d49] focus:outline-none"
                      : "text-[#A4A4A4] border-[#DCE4E8] "
                  } items-center   rounded-lg px-3 py-2  `}
                >
                  <BiUser className="text-gray-500" />
                  <Select
                    disabled={!activeButton}
                    value={gender}
                    onValueChange={setGender}
                  >
                    <SelectTrigger className="w-full shadow-none border-0 focus-visible:ring-0">
                      <SelectValue placeholder={gender || "Select Gender"} />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-200 max-w-[200px]">
                      <SelectGroup>
                        <SelectItem className="hover:bg-gray-200" value="male">
                          Male
                        </SelectItem>
                        <SelectItem
                          className="hover:bg-gray-200"
                          value="female"
                        >
                          Female
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <div className="md:flex md:flex-row flex-col md:gap-6 gap-3 md:pb-6 pb-2">
            <div className="w-full coolinput relative">
              <label
                className={`text  ${
                  activeButton ? "text-black/80 " : "text-[#A4A4A4]"
                } `}
                htmlFor="input"
              >
                Country
              </label>
              <div
                className={`flex h-[60px] border ${
                  activeButton
                    ? "text-black/80  border-[#004d49] focus:outline-none"
                    : "text-[#A4A4A4] border-[#DCE4E8] "
                } items-center   rounded-lg px-3 py-2 md:h-`}
              >
                <AiOutlineGlobal className="text-gray-500 flex-shrink-0" />
                <Popover open={openCountry} onOpenChange={setOpenCountry}>
                  <PopoverTrigger disabled={!activeButton} asChild>
                    <Button
                      variant="ghost"
                      className=" flex justify-between items-center w-full py-[27px]"
                    >
                      {selectedCountry ? (
                        selectedCountry.label
                      ) : (
                        <span className="text-gray-400">Select country</span>
                      )}
                      <FaAngleDown className="ml-auto opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="p-0 border border-gray-400 ml-5 w-[250px] md:h-[250px] translate-y-1/2 lg:translate-y-[0]  mt-1   bg-white">
                    <Command>
                      <CommandInput
                        placeholder="Search countries..."
                        className="h-9"
                      />
                      <CommandList>
                        <CommandEmpty>No country found.</CommandEmpty>
                        <CommandGroup>
                          {countries.map((country) => (
                            <CommandItem
                              key={country.value}
                              value={country.label}
                              onSelect={() => {
                                setSelectedCountry(country);
                                setOpenCountry(false);
                              }}
                            >
                              {country.label}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="coolinput w-full">
              <label
                className={`text  ${
                  activeButton ? "text-black/80 " : "text-[#A4A4A4]"
                } `}
                htmlFor="input"
              >
                City
              </label>
              <input
                disabled={!activeButton}
                className={` px-5 py-[17px]  rounded-[10px] md:text-base text-sm ${
                  activeButton
                    ? "border-[#004d49] text-black/60 border focus:outline-none"
                    : "text-[#A4A4A4] border border-[#DCE4E8] "
                }`}
                name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={city}
                type="text"
              />
            </div>
            <div className="coolinput w-full">
              <label
                className={`text  ${
                  activeButton ? "text-black/80 " : "text-[#A4A4A4]"
                } `}
                htmlFor="input"
              >
                Adress
              </label>
              <input
                className={` px-5 py-[17px]  rounded-[10px] md:text-base text-sm ${
                  activeButton
                    ? "border-[#004d49] text-black/60 border focus:outline-none"
                    : "text-[#A4A4A4] border border-[#DCE4E8] "
                }`}
                name="address"
                disabled={!activeButton}
                placeholder={address}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                type="text"
              />
            </div>
          </div>
        </div>
      </form>
      <Toaster position="top-right" richColors />
    </div>
  );
}
