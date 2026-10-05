"use client";
import React, { useState } from "react";
import { Play } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import resourceFileApi from "@/src/redux/features/resource-api/resourceApi";
import dateModifier from "@/lib/dateModifier";

// Types
// interface SessionRecord {
//   id: string;
//   session: string;
//   time: string;
//   date: string;
// }

// Mock data
// const sessionData: SessionRecord[] = [
//   { id: "1", session: "Session-1", time: "1h 30m", date: "27/9/2023" },
//   { id: "2", session: "Session-2", time: "1h 30m", date: "27/9/2023" },
//   { id: "3", session: "Session-3", time: "1h 30m", date: "27/9/2023" },
//   { id: "4", session: "Session-4", time: "1h 30m", date: "27/9/2023" },
//   { id: "5", session: "Session-5", time: "1h 30m", date: "27/9/2023" },
//   { id: "6", session: "Session-6", time: "1h 30m", date: "27/9/2023" },
//   { id: "8", session: "Session-8", time: "1h 30m", date: "27/9/2023" },
//   { id: "9", session: "Session-9", time: "1h 30m", date: "27/9/2023" },
//   { id: "10", session: "Session-10", time: "1h 30m", date: "27/9/2023" },
// ];

// shadcn/ui Table components

const tableHead = ["Session", "Time", "Date", "Video"];

// Main component
export default function SessionRecordsTable() {
  const [activeTab, setActiveTab] = useState<"record" | "document">("record");

  const { data: resourceFile } =
    resourceFileApi.useGetResourceFileQuery(undefined);
  console.log(resourceFile, "resourcefile");

  return (
    <div className="w-full mx-auto p-4 bg-white rounded-lg">
      {/* Tab Navigation */}
      <div className="flex mb-6">
        <button
          onClick={() => setActiveTab("record")}
          className={`px-4 py-2 text-base font-medium  transition-colors ${
            activeTab === "record"
              ? "text-teal-700 "
              : "text-gray-500  hover:text-gray-700"
          }`}
        >
          Record
        </button>
        <button
          onClick={() => setActiveTab("document")}
          className={`px-4 py-2 text-base font-medium transition-colors ml-6 ${
            activeTab === "document"
              ? "text-teal-700 "
              : "text-gray-500  hover:text-gray-700"
          }`}
        >
          Document
        </button>
      </div>

      {/* Table */}
      {activeTab === "record" && (
        <div className="overflow-hidden">
          <Table className="w-full">
            <TableHeader className="bg-gray-200  w-full">
              <TableRow className="bg-[#004d49] border-b-0 w-full ">
                {tableHead?.map((item, index) => (
                  <TableHead key={index} className="text-white text-lg p-2 ">
                    {item}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {resourceFile?.map((record, index) => (
                <TableRow
                  key={record.id}
                  className={`${
                    index % 2 === 0
                      ? "bg-white border-0"
                      : "bg-gray-50 border-0"
                  } text-base`}
                >
                  <TableCell className="font-medium text-gray-700 ">
                    {index + 1}
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {record?.duration} Min
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {dateModifier(record?.created_at)}
                  </TableCell>
                  <TableCell>
                    <TableCell>
                      <a
                        href={record?.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center bg-teal-700 hover:bg-teal-800 text-white p-2 rounded transition-colors w-8 h-8"
                      >
                        <Play className="w-4 h-4" fill="currentColor" />
                      </a>
                    </TableCell>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {activeTab === "document" && (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <p>Document content would go here</p>
        </div>
      )}
    </div>
  );
}
