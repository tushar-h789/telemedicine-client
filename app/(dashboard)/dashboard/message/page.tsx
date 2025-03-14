// app/messages/page.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Settings, Trash2 } from "lucide-react";
import MessageInterface from "./_components/message-interface";
import { useUser } from "./_components/user-context";
import { GoReport } from "react-icons/go";

export default function Message() {
  const { selectedUser } = useUser();
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate loading time (remove this in production and replace with actual data fetching)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handler for sending messages - can be implemented as needed
  const handleSendMessage = (audioUrl: string | null, message: string) => {
    console.log("Message sent:", message);
    console.log("Audio URL:", audioUrl);
    // In a real app, this would send the message to a backend service
  };

  return (
    <div className="flex flex-col h-full">
      {isLoading ? (
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      ) : (
        <>
          {/* Message Header */}
          <div className="flex justify-between border-b border-[#E0E0E0] pb-2">
            <div className="p-2 md:p-4 flex flex-start gap-2">
              <div>
                <Image
                  src={selectedUser.img}
                  alt="profile"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="inter font-semibold text-base leading-[26px] text-[#070707]">
                  {selectedUser.name}
                </span>
                <span className="inter font-normal text-xs leading-[20px] text-[#777980]">
                  {selectedUser.title}
                </span>
              </div>
            </div>
            <div className="p-2 md:p-4 cursor-pointer relative">
              <Settings onClick={() => setShowDropdown(!showDropdown)} />
              
              {showDropdown && (
                <div ref={dropdownRef} className="absolute right-0 my-2 w-48 rounded-md shadow-lg bg-white border border-[#E0E0E0] ring-opacity-5">
                  <div className="py-1 text-start">
                    <button
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        // Handle delete conversation
                        setShowDropdown(false);
                      }}
                    >
                      <Trash2 className="w-5 h-5" />
                      Delete Conversation
                    </button>
                    <button
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        // Handle report chat
                        setShowDropdown(false);
                      }}
                    >
                      <GoReport className="w-5 h-5" />
                      Report Chat
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Message Interface */}
          <MessageInterface
            onSendMessage={handleSendMessage}
            isChatOpen={true}
            setIsChatOpen={() => {}}
          />
        </>
      )}
    </div>
  );
}
