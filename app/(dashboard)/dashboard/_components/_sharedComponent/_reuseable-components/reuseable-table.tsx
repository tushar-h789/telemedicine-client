"use client";
import React from "react";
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

// interface TableItem {
//   id?: string | number;
//   [key: string]: unknown;
// }

// interface ReuseAbleTableProps<T extends TableItem> {
//   allClientDataList: T[]; // or a defined type
//   isLoadings: boolean;
//   currentItems: T[];
//   currentPage: number;
//   totalPages: number;
//   setCurrentPage: (page: number) => void;
//   tableHeader: string[];
//   tableRowDataRenderers: ((item: T, index: number) => React.ReactNode)[];
// }

const ReuseAbleTable = ({
  allClientDataList,
  isLoadings,
  currentItems,
  currentPage,
  totalPages,
  setCurrentPage,
  tableHeader,
  tableRowDataRenderers,
}) => {
  return (
    <div className=" ">
      <div className="  ">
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
              <TableCaption></TableCaption>
              <TableHeader>
                <TableRow className="text-left !border-b-0 ">
                  {tableHeader.map((header: string, index: number) => (
                    <TableHead
                      key={index}
                      className="p-2 inter text-[14px] font-normal text-center text-[#C9C9C9]"
                    >
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              {currentItems?.map((item, index) => (
                <TableBody key={item?.id || index}>
                  <TableRow
                    key={index}
                    className=" text-gray-800 inter font-normal text-[14px] "
                  >
                    {tableRowDataRenderers.map((renderFn, colIndex) => (
                      <TableCell key={colIndex} className="text-center">
                        {renderFn(item, index)}
                      </TableCell>
                    ))}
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
            allClientDataList?.length >= 5 ? "block" : "hidden"
          } `}
        >
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
};

export default ReuseAbleTable;

// ==============without typescript================
// "use client";
// import React from "react";
// import PaginationComponent from "@/app/components/shared/Pagination";

// import {
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// interface ReuseAbleTableProps {
//   allClientDataList: any[]; // or a defined type
//   isLoadings: boolean;
//   currentItems: any[];
//   currentPage: number;
//   totalPages: number;
//   setCurrentPage: (page: number) => void;
//   tableHeader: string[];
//   tableRowDataRenderers: ((item: any, index: number) => React.ReactNode)[];
// }

// const ReuseAbleTable = ({
//   allClientDataList,
//   isLoadings,
//   currentItems,
//   currentPage,
//   totalPages,
//   setCurrentPage,
//   tableHeader,
//   tableRowDataRenderers,
// }:ReuseAbleTableProps) => {
//   return (
//     <div className=" ">
//       <div className="  ">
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
//                   {tableHeader.map((header: string,index:number) => (
//                     <TableHead key={index} className="p-2 inter text-[14px] font-normal text-center text-[#C9C9C9]">
//                       {header}
//                     </TableHead>
//                   ))}
//                 </TableRow>
//               </TableHeader>
//               {currentItems?.map((item, index) => (
//                 <TableBody key={item?.id || index}>
//                   <TableRow
//                     key={index}
//                     className=" text-gray-800 inter font-normal text-[14px] "
//                   >
//                     {tableRowDataRenderers.map((renderFn, colIndex) => (
//                       <TableCell key={colIndex} className="text-center" >
//                         {renderFn(item, index)}
//                       </TableCell>
//                     ))}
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
//             allClientDataList?.length >= 5 ? "block" : "hidden"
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

// export default ReuseAbleTable;
