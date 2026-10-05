"use client";

import { useEffect, useState } from "react";
import { AiOutlineGlobal } from "react-icons/ai";
import { BiUser } from "react-icons/bi";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FaAngleDown } from "react-icons/fa6";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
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
import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import authApi from "@/src/redux/features/auth/authApi";
import { toast, Toaster } from "sonner";
import ISO6391 from "iso-639-1";
import countryList from "react-select-country-list";
// import { set } from 'date-fns';

interface FormattedLanguage {
  value: string;
}

export default function UserInfoPage() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<
    { value: string }[]
  >([]);
  const [location, setLocation] = useState("");
  const [open, setOpen] = useState(false);
  const [openCountry, setOpenCountry] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<{
    label: string;
    value: string;
  } | null>(null);

  const countries = countryList().getData();

  const allLanguages = ISO6391.getAllCodes()
    .map((code) => ({
      value: code,
      label: ISO6391.getName(code),
    }))
    .filter((lang) => lang.label) // remove empty/invalid names just in case
    .sort((a, b) => a.label.localeCompare(b.label));

  // Move English to the top
  const languages = [
    ...allLanguages.filter((lang) => lang.value === "en"),
    ...allLanguages.filter((lang) => lang.value !== "en"),
  ];

  const toggleLanguage = (language: { value: string }) => {
    setSelectedLanguages((prev) => {
      if (prev.some((item) => item.value === language.value)) {
        return prev.filter((item) => item.value !== language.value);
      } else {
        return [...prev, language];
      }
    });
  };

  const removeLanguage = (language: { value: string }) => {
    setSelectedLanguages((prev) =>
      prev.filter((item) => item.value !== language.value)
    );
  };

  const { data, isLoading } = authApi.useMeQuery(undefined);
  const [updateUserInfo] = authApi.useUpdetInfoMutation();

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (data && data["success"] && !initialized) {
      const user = data["data"];
      setAge(user.age || "");
      setGender(user.gender || "");
      setLocation(user.address || "");
      // setSelectedCountry(user.country || null);

      const langArray = user.selectedLanguages || [];

      const formattedLanguages: FormattedLanguage[] = langArray.map((lang) => {
        if (typeof lang === "string") {
          return { value: lang };
        }
        if (lang && typeof lang === "object" && lang.value) {
          return { value: lang.value };
        }
        return { value: "unknown" };
      });

      setSelectedLanguages(formattedLanguages);
      const countryFromApi = countries.find((c) => c.value === user.country);
      setSelectedCountry(countryFromApi || null);
      setInitialized(true);
    }
  }, [data, initialized]);

  if (isLoading || !initialized) {
    return <p className="text-center">Loading user information...</p>;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const userData = {
        age,
        gender,
        language: selectedLanguages.map((l) => l.value),
        address: location,
        country: selectedCountry?.value,
      };
      const response = await updateUserInfo(userData).unwrap();

      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto sm:px-4">
      <div className="flex flex-col min-h-[90vh] justify-center items-center text-left">
        <Card className="shadow-md rounded-lg p-8 md:p-8 w-full lg:max-w-[1200px]">
          <CardContent className="p-0">
            <h2 className="text-[#004D49] text-[24px] md:text-[32px] font-normal leading-[130%] dmSerif mb-2">
              Enter Your <span className="font-semibold">Information</span>
            </h2>
            <p className="text-[#58545E] text-base md:text-lg font-normal leading-[180%] inter w-full sm:w-[60%] mb-6 md:mb-10">
              Sign up to connect with expert coaches, unlock personalized
              guidance, and start your journey toward growth and success.
            </p>

            <form className="w-full" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
                {/* Age */}
                <div>
                  <Label
                    htmlFor="age"
                    className="block text-gray-600 mb-2 inter"
                  >
                    Age
                  </Label>
                  <div className="flex items-center border border-gray-300 rounded-lg md:h-[55px] px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                    <BiUser className="text-gray-500" />
                    <Input
                      id="age"
                      type="number"
                      name="age"
                      placeholder="Enter your age"
                      className="ml-2 flex-1 bg-transparent border-none outline-none inter p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </div>
                </div>

                {/* Languages */}
                <div>
                  <Label
                    htmlFor="language"
                    className="block text-gray-600 mb-2 inter"
                  >
                    Languages
                  </Label>
                  <div className="flex items-center border border-gray-300 rounded-lg  px-3 py-3.5 md:h-[55px] bg-[rgba(230,237,237,0.5)]">
                    <AiOutlineGlobal className="text-gray-500 flex-shrink-0" />
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="ghost"
                          role="combobox"
                          aria-expanded={open}
                          className="ml-2 flex justify-between items-center w-full text-left font-normal border-none outline-none h-auto p-0 hover:bg-transparent"
                        >
                          {selectedLanguages.length > 0 ? (
                            <div className="flex flex-wrap gap-1">
                              {selectedLanguages.map((language) => (
                                <Badge
                                  key={language.value}
                                  variant="outline"
                                  className="mr-1 bg-[#E6EDED] text-[#004D49] hover:bg-[#D6EDED] py-0.5"
                                >
                                  {languages.find(
                                    (l) => l.value === language.value
                                  )?.label || language.value}
                                  <span
                                    className="ml-1 rounded-full outline-none"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      removeLanguage(language);
                                    }}
                                  >
                                    <X className="h-3 w-3" />
                                  </span>
                                </Badge>
                              ))}
                            </div>
                          ) : (
                            <div className="flex relative w-full justify-between items-center gap-2">
                              <span className="text-gray-400">
                                Select languages
                              </span>
                              <span className=" flex justify-end mr-5 w-full h-full">
                                <FaAngleDown className=" opacity-50" />
                              </span>
                            </div>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="p-0 w-full  min-w-[250px] lg:h-[250px] mt-3 -translate-x-9 translate-y-1/2 lg:translate-y-[0] bg-white">
                        <Command>
                          <CommandInput
                            placeholder="Search languages..."
                            className="h-9"
                          />
                          <CommandList>
                            <CommandEmpty>No language found.</CommandEmpty>
                            <CommandGroup>
                              {languages.map((language) => {
                                const isSelected = selectedLanguages.some(
                                  (item) => item.value === language.value
                                );
                                return (
                                  <CommandItem
                                    key={language.value}
                                    value={language.label}
                                    onSelect={() => toggleLanguage(language)}
                                    className={cn(
                                      "flex items-center gap-2  cursor-pointer ",
                                      isSelected
                                        ? "font-medium bg-gray-200"
                                        : "font-normal"
                                    )}
                                  >
                                    <div
                                      className={cn(
                                        "flex h-4  w-4 items-center justify-center rounded-sm border border-primary",
                                        isSelected
                                          ? "bg-primary text-primary-foreground"
                                          : "opacity-50"
                                      )}
                                    >
                                      {isSelected ? (
                                        <Check className="h-3 w-3" />
                                      ) : null}
                                    </div>
                                    <span className="">{language.label}</span>
                                  </CommandItem>
                                );
                              })}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>

              {/* Gender and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6">
                <div>
                  <Label
                    htmlFor="gender"
                    className="block text-gray-600 mb-2 inter"
                  >
                    Gender
                  </Label>
                  <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 md:h-[55px] bg-[rgba(230,237,237,0.5)]">
                    <BiUser className="text-gray-500" />
                    <Select value={gender} onValueChange={setGender}>
                      <SelectTrigger className="w-full border-0 focus-visible:ring-0">
                        <SelectValue placeholder={gender || "Select Gender"} />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-200 max-w-[200px]">
                        <SelectGroup>
                          <SelectItem
                            className="hover:bg-gray-200"
                            value="male"
                          >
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
                <div>
                  {/* <Label htmlFor="location" className="block text-gray-600 mb-2 inter">Location</Label>
                    <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 md:h-[55px] bg-[rgba(230,237,237,0.5)]">
                      <BiMap className="text-gray-500" />
                      <Input
                        id="location"
                        type="text"
                        placeholder="Enter your location"
                        className="ml-2 flex-1 bg-transparent border-none outline-none inter p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div> */}

                  <div className="">
                    <Label
                      htmlFor="country "
                      className="block text-gray-600 mb-2 inter"
                    >
                      Country
                    </Label>
                    <div className="flex items-center mt-2 border rounded-lg px-3 py-3.5 md:h-[55px] border-gray-300 bg-[rgba(230,237,237,0.5)]">
                      <AiOutlineGlobal className="text-gray-500 flex-shrink-0" />
                      <Popover open={openCountry} onOpenChange={setOpenCountry}>
                        <PopoverTrigger asChild>
                          <Button
                            variant="ghost"
                            className=" flex justify-between items-center w-full p-0"
                          >
                            {selectedCountry ? (
                              selectedCountry.label
                            ) : (
                              <span className="text-gray-400">
                                Select country
                              </span>
                            )}
                            <FaAngleDown className="ml-auto opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="p-0 ml-5 w-[250px] md:h-[250px] translate-y-1/2 lg:translate-y-[0]  mt-1   bg-white">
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
                </div>
              </div>

              {/* Buttons */}
              <div>
                <Button
                  type="submit"
                  className="w-full mb-3.5 bg-[#FFF] rounded-[53px] inter border border-[#004D49] py-2 text-black hover:bg-transparent hover:text-black"
                  variant="outline"
                >
                  Save
                </Button>
                <Button
                  type="button"
                  className="w-full bg-[#FFF] rounded-[53px] border inter border-[#fff] hover:border-[#004D49] py-2 text-black hover:bg-transparent"
                  variant="ghost"
                >
                  Back
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
        <div className="mt-6 md:mt-10 mb-10">
          <p className="text-[#58545E] text-center text-sm md:text-base inter">
            © 2025 ALL RIGHTS RESERVED
          </p>
        </div>
        <Toaster position="top-right" richColors />
      </div>
    </div>
  );
}
