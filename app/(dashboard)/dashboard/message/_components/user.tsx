// app/messages/_components/user.tsx
"use client";

import React from "react";
import Image from "next/image";

interface UserProps {
  img: string;
  name: string;
  time: string;
  title: string;
  lastMessage: string;
  onClick: () => void;
  isSelected: boolean;
  unread?: number;
  isOnline?: boolean;
}

const User: React.FC<UserProps> = ({
  img,
  name,
  time,
  title,
  lastMessage,
  onClick,
  isSelected,
  unread,
  isOnline,
}) => {
  return (
    <li
      className={`flex justify-between p-4 cursor-pointer hover:bg-gray-100 transition-colors ${
        isSelected ? "bg-gray-200  font-bold text-sm leading-[26px] " : ""
      } border-b border-[#E0E0E0]`}
      onClick={onClick}
    >
      <div className="flex gap-3">
        <div className="relative">
          <Image src={img} alt={name} width={40} height={40} className="rounded-full" />
          {isOnline && (
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          )}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="inter font-semibold text-sm leading-[22px]">{name}</span>
            <span className="inter text-xs leading-[20px] text-[#A4A4A4]">{time}</span> 
          </div>
          <span className="inter text-xs leading-[20px] text-[#777980]">{title}</span>
          <span className="inter text-xs leading-[20px] text-[#1E1E1E] truncate max-w-[150px]">
            {lastMessage}
          </span>
        </div>
      </div>
      {unread && unread > 0 && (
        <div className="flex items-start">
          <span className="bg-[#004D49] text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
            {unread}
          </span>
        </div>
      )}
    </li>
  );
};

export default User;