import React from "react";

export default function Loading() {
  return (
    <div className="flex items-center justify-center h-screen w-full ">
      <div className="bg-white p-6 rounded-[12px] w-full max-w-[90%] overflow-hidden max-h-[80vh] ">
        <div className="h-6 bg-gray-300 w-1/4 rounded mb-4 animate-pulse"></div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="h-16 bg-gray-300 rounded animate-pulse"
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
