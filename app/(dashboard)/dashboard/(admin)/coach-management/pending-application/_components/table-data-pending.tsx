// "use client";
// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import PaginationComponent from "@/app/components/shared/Pagination";
// import authApi from "@/src/redux/features/auth/authApi";

// import {
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { RiDeleteBinFill } from "react-icons/ri";
// import { FiEye } from "react-icons/fi";
// import img from "@/public/Ellipse.png";
// import coachDashboarConsumerApi from "@/src/redux/features/coach-api/consumerApi";

// const coachApplications = [
//   {
//     id: "01",
//     name: "Isagi Yoichi",
//     date: "03 May 2023",
//     role: "Wellness Coach",
//     description: "A passionate Wellness...",
//     status: "Pending",
//     img: img,
//   },
//   {
//     id: "02",
//     name: "Laeonardo D.",
//     date: "05 May 2023",
//     role: "Financial Coach",
//     description: "A passionate Wellness...",
//     status: "Pending",
//     img: img,
//   },
//   {
//     id: "03",
//     name: "Kaiser Brown",
//     date: "05 May 2023",
//     role: "Nutrition Coach",
//     description: "A passionate Wellness...",
//     status: "Pending",
//     img: img,
//   },
//   {
//     id: "05",
//     name: "Stephanie Nicol",
//     date: "05 May 2023",
//     role: "Life Coach",
//     description: "A passionate Wellness...",
//     status: "Pending",
//     img: img,
//   },
//   {
//     id: "06",
//     name: "Iva Ryan",
//     date: "08 May 2023",
//     role: "Wellness Coach",
//     description: "A passionate Wellness...",
//     status: "Pending",
//     img: img,
//   },
//   {
//     id: "07",
//     name: "Iva Ryan",
//     date: "08 May 2023",
//     role: "Wellness Coach",
//     description: "A passionate Wellness...",
//     status: "Pending",
//     img: img,
//   },
//   {
//     id: "08",
//     name: "Iva Ryan",
//     date: "08 May 2023",
//     role: "Financial Coach",
//     description: "A passionate Wellness...",
//     status: "Pending",
//     img: img,
//   },
// ];

// const TableDataPending = () => {
//   const [showTypeFilter, setShowTypeFilter] = React.useState(false);
//   const [selectedType, setSelectedType] = React.useState("All types");
//   const [currentPage, setCurrentPage] = React.useState(1);
//   const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

//   const { data: consumerData, isLoading: isLoadings } =
//   coachDashboarConsumerApi.useGetCoachDashboardConsumerQuery(undefined);

//   //kust change here
//   const consumerDataList = coachApplications;

//   const filteredSchedules = React.useMemo(() => {
//     let filtered = consumerDataList;

//     if (selectedType !== "All types") {
//       filtered = filtered.filter(
//         (schedule) =>
//           schedule.status?.toUpperCase() === selectedType.toUpperCase()
//       );
//     }

//     return filtered;
//   }, [selectedType, consumerDataList]);

//   // const types = React.useMemo(() => {
//   //     const uniqueTypes = Array.from(new Set(consumerData?.customerlist?.map(schedule => schedule.status))) as string[];
//   //     return ["All types", ...uniqueTypes];
//   // }, [consumerData]);

//   const types = [
//     "All types",
//     "Ongoing",
//     "In Progress",
//     "Completed",
//     "Confirmed",
//     "Cancel",
//   ];

//   // pagination logic
//   const itemsPerPage = 10;

//   const totalPages = Math.ceil(filteredSchedules.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentItems = filteredSchedules.slice(startIndex, endIndex);

//   const typeFilterRef = React.useRef<HTMLDivElement>(null);

//   // Add click outside handler
//   React.useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         typeFilterRef.current &&
//         !typeFilterRef.current.contains(event.target as Node)
//       ) {
//         setShowTypeFilter(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   return (
//     <div className=" bg-[#ffffff] rounded-[12px]">
//       <div className="rounded-[12px] p-[18px]  ">
//         <div className="flex justify-between">
//           <h2 className="text-2xl dmSerif font-normal leading-[150%] text-[#004D49]">
//             Pending Application
//           </h2>
//           {isLoadings ? (
//             <div className="w-32 h-10 bg-gray-300 rounded animate-pulse"></div>
//           ) : (
//             <div className="relative" ref={typeFilterRef}>
//               <button
//                 onClick={() => setShowTypeFilter(!showTypeFilter)}
//                 className="flex items-center cursor-pointer inter font-normal text-[#19203166] text-sm  gap-2 px-4 py-2 border border-[#19203166] rounded-md bg-[#F9FAFB] shadow-sm hover:bg-gray-100"
//               >
//                 {/* <LucideSettings2 className="w-5 h-5" /> */}
//                 {selectedType}
//               </button>
//               {showTypeFilter && (
//                 <div className="absolute right-0 mt-1 w-48 bg-white border border-[#E5E7EB] rounded-md shadow-lg z-10">
//                   {types.map((type, index) => (
//                     <button
//                       key={`${type}-${index}`}
//                       className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                       onClick={() => {
//                         setSelectedType(type);
//                         setShowTypeFilter(false);
//                       }}
//                     >
//                       {type}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         <div className="mt-4  overflow-x-auto">
//           {isLoadings ? (
//             <div className="min-w-[860px] lg:min-w-full">
//               {/* Loading skeleton for table header */}
//               <div className="h-12 bg-gray-300 rounded-t animate-pulse mb-2"></div>

//               {/* Loading skeleton for table rows */}
//               {[1, 2, 3, 4, 5].map((item) => (
//                 <div
//                   key={item}
//                   className="h-16 bg-gray-300 rounded animate-pulse mb-2"
//                 ></div>
//               ))}
//             </div>
//           ) : (
//             <Table className="min-w-[860px] lg:min-w-full border-collapse">
//               <TableCaption></TableCaption>
//               <TableHeader>
//                 <TableRow className="text-left !border-b-0 ">
//                   <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
//                     No
//                   </TableHead>
//                   <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
//                     Coach Name
//                   </TableHead>
//                   <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
//                     Created Date
//                   </TableHead>
//                   <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
//                     Category
//                   </TableHead>
//                   <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
//                     Bio
//                   </TableHead>
//                   <TableHead className="p-2 pl-4 inter text-[14px] font-normal text-[#C9C9C9]">
//                     Status
//                   </TableHead>
//                   <TableHead className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">
//                     Action
//                   </TableHead>
//                 </TableRow>
//               </TableHeader>
//               {currentItems.map((consumer, index) => (
//                 <TableBody key={index}>
//                   <TableRow
//                     key={index}
//                     className=" text-gray-800 inter font-normal text-[14px] "
//                   >
//                     <TableCell className=" inter font-bold ">
//                       {index + 1}
//                     </TableCell>
//                     <TableCell className=" flex items-center gap-3 ">
//                       <Image
//                         // src={`${imageUrl}/storage/avatar/${consumer?.img}`}
//                         src={consumer.img.src}
//                         alt={consumer.name || "image"}
//                         width={100}
//                         height={100}
//                         className="rounded-full w-[30px] h-[30px] object-cover"
//                         crossOrigin="anonymous"
//                       />
//                       {consumer.name}
//                     </TableCell>
//                     <TableCell className="">{consumer.date}</TableCell>
//                     <TableCell className="">{consumer.role}</TableCell>
//                     <TableCell className="">{consumer.description}</TableCell>
//                     <TableCell className="">
//                       <span
//                         className={`text-sm font-medium px-3 py-2 rounded-lg 
//                                                     ${
//                                                       consumer.status ===
//                                                       "Pending"
//                                                         ? "bg-yellow-100 text-yellow-600"
//                                                         : consumer.status ===
//                                                           "COMPLETE"
//                                                         ? "bg-green-300 text-green-600"
//                                                         : consumer.status ===
//                                                           "CONFIRMED"
//                                                         ? "bg-[#ECF8F0CC] text-[#548885]"
//                                                         : consumer.status ===
//                                                           "CANCEL"
//                                                         ? "bg-red-100 text-red-600"
//                                                         : "bg-gray-100 text-gray-600"
//                                                     }`}
//                       >
//                         {consumer.status}
//                       </span>
//                     </TableCell>
//                     <TableCell className="">
//                       <div className="flex items-center gap-1">
//                         <span className="bg-[#2B7F75] w-6 h-6 flex items-center justify-center text-white rounded-md">
//                           {" "}
//                           <FiEye />{" "}
//                         </span>
//                         <span className="bg-[#CE2C60] w-6 h-6 flex items-center justify-center text-white rounded-md">
//                           <RiDeleteBinFill className="" />
//                         </span>
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 </TableBody>
//               ))}
//             </Table>
//           )}
//         </div>
//       </div>
//       {!isLoadings && (
//         <div
//           className={`flex justify-center py-4 ${
//             consumerDataList?.length >= 5 ? "block" : "hidden"
//           } `}
//         >
//           <PaginationComponent
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={setCurrentPage}
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default TableDataPending;
