"use client";
import React, { useState } from "react";
import Image from "next/image";
import PaginationComponent from "@/app/components/shared/Pagination";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";


import coachSubscriptionRequestApi from "@/src/redux/features/coach-api/coachSubscriptionRequestApi";
import { toast, Toaster } from "sonner";

const SubscriptionRequestTable = () => {
  const [showTypeFilter, setShowTypeFilter] = React.useState(false);
  const [selectedType, setSelectedType] = React.useState("All types");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [openApproval, setOpenApproval] = useState<string | null>(null);
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const {
    data: allUserData,
    isLoading: isLoadings,
    refetch,
  } = coachSubscriptionRequestApi.useSubscriptionRequestQuery(undefined);

  //kust change here
  const allUserDataList = allUserData
  console.log(allUserDataList)

  const filteredSchedules = React.useMemo(() => {
    let filtered = allUserDataList;

    if (selectedType !== "All types") {
      filtered = filtered.filter((schedule) =>
        schedule.categories.some(
          (categorie) => categorie.toUpperCase() === selectedType.toUpperCase()
        )
      );
    }

    return filtered;
  }, [selectedType, allUserDataList]);



  // const types = React.useMemo(() => {
  //     const uniqueTypes = Array.from(new Set(coachData?.customerlist?.map(schedule => schedule.status))) as string[];
  //     return ["All types", ...uniqueTypes];
  // }, [coachData]);

  const types = [
    "All types",
    "Life Coach",
    "Nutrition Coach",
    "Wellness Coach",
    "Financial Coach",
  ];

  // pagination logic
  const itemsPerPage = 10;

  const totalPages = Math.ceil(filteredSchedules?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredSchedules?.slice(startIndex, endIndex);

  const typeFilterRef = React.useRef<HTMLDivElement>(null);

  // Add click outside handler
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        typeFilterRef.current &&
        !typeFilterRef.current.contains(event.target as Node)
      ) {
        setShowTypeFilter(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [approveSubmission] =
    coachSubscriptionRequestApi.useSubmitUserApprovedMutation();

  const handleButton = async (orderId) => {
    try {
      const response = await approveSubmission(orderId).unwrap();
      
      toast.success(String(response?.success || "Approved successfully"));

      // Close dialog
      setOpenApproval(null);

      // Refetch to update the users list with the new approval status
      refetch();
    } catch (error) {
      console.error("Error approving order:", error);
      toast.error(error?.data?.message || "Failed to approve");

      // Still close the dialog on error
      setOpenApproval(null);
    }
  };

  return (
    <div className=" bg-[#ffffff] rounded-[12px]">
      <div className="rounded-[12px] p-[18px]  ">
        <div className="flex justify-between">
          <h2 className="text-2xl dmSerif font-normal leading-[150%] text-[#004D49]">
            All User
          </h2>
          {isLoadings ? (
            <div className="w-32 h-10 bg-gray-300 rounded animate-pulse"></div>
          ) : (
            <div className="relative" ref={typeFilterRef}>
              <button
                onClick={() => setShowTypeFilter(!showTypeFilter)}
                className="flex items-center cursor-pointer inter font-normal text-[#19203166] text-sm  gap-2 px-4 py-2 border border-[#19203166] rounded-md bg-[#F9FAFB] shadow-sm hover:bg-gray-100"
              >
                {/* <LucideSettings2 className="w-5 h-5" /> */}
                {selectedType}
              </button>
              {showTypeFilter && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-[#E5E7EB] rounded-md shadow-lg z-10">
                  {types.map((type, index) => (
                    <button
                      key={`${type}-${index}`}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        setSelectedType(type);
                        setShowTypeFilter(false);
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-4  overflow-x-auto">
          {isLoadings ? (
            <div className="min-w-[860px] lg:min-w-full">
              {/* Loading skeleton for table header */}
              <div className="h-12 bg-gray-300 rounded-t animate-pulse mb-2"></div>

              {/* Loading skeleton for table rows */}
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="h-16 bg-gray-300 rounded animate-pulse mb-2"
                ></div>
              ))}
            </div>
          ) : (
            <Table className="min-w-[860px] lg:min-w-full border-collapse">
              <TableCaption>{currentItems?.length === 0 && (
                    <div
                      className="text-center py-6 text-sm text-gray-400 border-t"
                    >
                      No subscription request found
                    </div>
                )}</TableCaption>
              <TableHeader>
                <TableRow className="text-left !border-b-0 ">
                  <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    No
                  </TableHead>
                  <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    Order Id
                  </TableHead>
                  <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    User Profile
                  </TableHead>
                  <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    Type
                  </TableHead>
                  <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    hired Date
                  </TableHead>
                  <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
                    Price
                  </TableHead>
                  <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9] text-center">
                    Approval
                  </TableHead>
                </TableRow>
              </TableHeader>

              {currentItems?.map((user, index) => (
                <TableBody key={index}>
                  <TableRow
                    key={index}
                    className=" text-gray-800 inter font-normal text-[14px] "
                  >
                    <TableCell className=" inter font-bold ">
                      {index + 1}
                    </TableCell>
                    <TableCell className=" inter font-bold ">
                      {user?.orderId}
                    </TableCell>
                    <TableCell className=" flex items-center gap-3 ">
                      <Image
                        src={
                          user?.avatar
                            ? `${imageUrl}/storage/avatar/${user.avatar}`
                            : "/placeholder.png"
                        }
                        alt={user?.name || "image"}
                        width={100}
                        height={100}
                        className="rounded-full w-[30px] h-[30px] object-cover"
                        crossOrigin="anonymous"
                      />
                      {user?.name}
                    </TableCell>
                    <TableCell className="">{user?.type}</TableCell>
                    <TableCell className="">{user?.hireDate}</TableCell>
                    <TableCell className="">${user?.price}</TableCell>
                    <TableCell className="text-center">
                      {user?.aproval ? (
                        <button className="px-3 py-2 bg-[#004D49] text-white font-medium rounded-[8px]">
                          Approved
                        </button>
                      ) : (
                        <div>
                          <button
                            className="px-3 py-2 cursor-pointer bg-yellow-500 text-white font-medium rounded-[8px]"
                            onClick={() => setOpenApproval(user?.orderId)}
                          >
                            Make Approve
                          </button>
                          <Dialog
                            open={openApproval === user?.orderId}
                            onOpenChange={(open) => {
                              if (!open) setOpenApproval(null);
                            }}
                          >
                            <DialogContent className="bg-white border-0">
                              <DialogHeader>
                                <DialogTitle>
                                  Are you absolutely sure?
                                </DialogTitle>
                                <DialogDescription className="text-2xl">
                                  you want to make Approve this user
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter className="sm:justify-end">
                                <button
                                  onClick={() => handleButton(user?.orderId)}
                                  className="cursor-pointer justify-end px-4 py-1 rounded-lg bg-[#004D49] text-medium text-white"
                                >
                                  Yes
                                </button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                </TableBody>
              ))}
            </Table>
          )}
        </div>
      </div>
      {!isLoadings && (
        <div
          className={`flex justify-center py-4 ${
            allUserDataList?.length >= 5 ? "block" : "hidden"
          } `}
        >
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      <Toaster position="top-right" richColors />
    </div>
  );
};

export default SubscriptionRequestTable;
