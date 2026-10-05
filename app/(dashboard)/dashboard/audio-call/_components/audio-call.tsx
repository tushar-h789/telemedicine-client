"use client";

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/redux/store';
import {
  setCallActive,
} from '@/src/redux/features/call/callSlice';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PhoneIcon, SettingsIcon } from "lucide-react";
import HoldIcon from "@/public/img/profile-details/hold.png";
import { IoMdMic, IoMdMicOff } from "react-icons/io";
import { FiVideo } from "react-icons/fi";
import { BsChatDots } from "react-icons/bs";
import { GrStatusPlaceholder } from "react-icons/gr";
import SettingsPopup from "./settings-popup";
import CallChat from "./call-chat";
// Remove the useCall import
// import { useCall } from "./call-context";

interface Message {
  id: number;
  text: string;
  sender: string;
  timestamp: Date;
  isAudio?: boolean;
  audioDuration?: string;
  audioUrl?: string;
}

interface CallInterfaceProps {
  userAvatar: string;
  otherAvatar: string;
  meAvatar: string;
  initialCallTime?: number;
  onEndCall?: () => void;
  callType?: "audio" | "video";
}

export default function CallInterface({
  otherAvatar,
  meAvatar,
  initialCallTime = 0,
  onEndCall = () => {},
  callType = "audio",
}: CallInterfaceProps) {
  const callUser = useSelector((state: RootState) => state.call.user);
  const dispatch = useDispatch();
  
  const [callTime, setCallTime] = useState(initialCallTime);
  const [isMuted, setIsMuted] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "This is really amazing game!",
      sender: "other",
      timestamp: new Date(),
    },
    {
      id: 2,
      text: "I just wanted to let everyone know that Kira won her game today. She even got her first goal!",
      sender: "other",
      timestamp: new Date(),
    },
    {
      id: 3,
      text: "",
      sender: "me",
      timestamp: new Date(),
      isAudio: true,
      audioDuration: "00:40",
    },
    {
      id: 4,
      text: "This is really amazing game!",
      sender: "other",
      timestamp: new Date(),
    },
    {
      id: 5,
      text: "Thanks everyone. I am super happy today.",
      sender: "me",
      timestamp: new Date(),
    },
    {
      id: 6,
      text: "Thanks everyone. I am super happy today.",
      sender: "other",
      timestamp: new Date(),
    },
    {
      id: 7,
      text: "I just wanted to let everyone know that Kira won her game today. She even got her first goal!I just wanted to let everyone know that Kira won her game today. She even got her first goal!I just wanted to let everyone know that Kira won her game today. She even got her first goal!I just wanted to let everyone know that Kira won her game today. She even got her first goal!I just wanted to let everyone know that Kira won her game today. She even got her first goal!I just wanted to let everyone know that Kira won her game today. She even got her first goal!I just wanted to let everyone know that Kira won her game today. She even got her first goal!",
      sender: "other",
      timestamp: new Date(),
    },
  ]);

  // Timer for call duration
  useEffect(() => {
    const timer = setInterval(() => {
      setCallTime((prevTime) => prevTime + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time as MM:SS
  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const handleSendMessage = (audioUrl: string | null, message: string) => {
    const newMessage = {
      id: messages.length + 1,
      text: audioUrl ? "" : message,
      sender: "me",
      timestamp: new Date(),
      isAudio: !!audioUrl,
      audioDuration: audioUrl ? "00:00" : undefined,
      audioUrl: audioUrl || undefined,
    };
    setMessages([...messages, newMessage]);
  };

  const handleEndCall = () => {
    dispatch(setCallActive(false));
    onEndCall();
  };

  // Add null check for callUser in the JSX
  return (
    <div className="flex h-[90vh]">
      <div className={`flex flex-col items-center justify-between ${
        isChatOpen ? "w-2/3" : "w-full"
      } bg-gray-50 py-8 transition-all duration-300`}>
        {callType === "audio" ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-emerald-500">
              <Image
                src={callUser?.img || otherAvatar}
                alt={callUser?.name || "User"}
                fill
                className="object-cover"
              />
            </div>

            <h2 className="text-xl font-medium text-gray-900 mt-4">
              {callUser?.name || "User"}
            </h2>
            <p className="text-sm text-gray-500">{callUser?.title || ""}</p>
            <p className="text-sm text-gray-500 mt-1">{formatTime(callTime)}</p>
          </div>
        ) : (
          <div className="w-full">
            <div className="relative w-full h-[70vh] overflow-hidden ">
              <Image
                src={otherAvatar}
                alt={otherAvatar}
                fill
                className="object-cover"
              />
              <Image
                src={meAvatar}
                alt={meAvatar}
                width={150}
                height={150}
                className="object-cover absolute top-5 right-5"
              />
            </div>

            <p className="text-sm text-gray-500 mt-1">{formatTime(callTime)}</p>
          </div>
        )}

        {/* Bottom section - Call controls */}
        <div className="w-full">
          <div className="bg-white p-4 rounded-xl shadow-sm py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
              <div className="flex items-center gap-6 md:gap-10">
                {/* Record button */}
                <div className="flex flex-col items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full w-7 h-7 text-[#EB3D4D] border border-[#EB3D4D] cursor-pointer"
                  >
                    <div className="w-3 h-3 bg-[#EB3D4D] rounded-full" />
                  </Button>
                  <span className="text-xs md:text-sm text-[#EB3D4D] font-medium inter-medium">
                    Record
                  </span>
                </div>

                {/* Hold button */}
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="rounded-full w-8 h-8 md:w-10 md:h-10 text-gray-400 cursor-pointer duration-300 ease-linear hover:bg-gray-100 flex items-center justify-center"
                    onClick={() => setIsHolding(!isHolding)}
                  >
                    {isHolding ? (
                      <GrStatusPlaceholder className="h-4 w-4 md:h-5 md:w-5" />
                    ) : (
                      <Image
                        src={HoldIcon}
                        alt="Hold"
                        width={24}
                        height={24}
                        className="w-6 h-6 md:w-8 md:h-8"
                      />
                    )}
                  </div>
                  <span className="text-xs md:text-sm inter-medium font-normal text-[#A4A4A4]">
                    Hold
                  </span>
                </div>
              </div>

              {/* Main call controls */}
              <div className="flex items-center gap-2 md:gap-3">
                {/* Mute button */}
                <Button
                  size="icon"
                  variant="outline"
                  className={`rounded-full w-9 h-9 md:w-12 md:h-12 cursor-pointer ${
                    isMuted ? "bg-[#004D49]" : "bg-white"
                  }`}
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? (
                    <IoMdMicOff className="h-5 w-5 md:h-8 md:w-8 text-white" />
                  ) : (
                    <IoMdMic className="h-5 w-5 md:h-8 md:w-8" />
                  )}
                </Button>

                {/* End call button */}
                <Button
                  size="icon"
                  className="rounded-full w-9 h-9 md:w-12 md:h-12 bg-[#EB3D4D] hover:bg-[#EB3D4D]/80 cursor-pointer duration-300 ease-linear"
                  onClick={handleEndCall}
                >
                  <PhoneIcon className="h-4 w-4 md:h-5 md:w-5 text-white" />
                </Button>

                {/* Video button */}
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full w-9 h-9 md:w-12 md:h-12 bg-white cursor-pointer duration-300 ease-linear hover:bg-gray-100"
                >
                  <FiVideo className="h-4 w-4 md:h-5 md:w-5 text-gray-800" />
                </Button>
              </div>

              <div className="flex items-center gap-6 md:gap-10">
                {/* Chat button */}
                <div
                  className="flex flex-col items-center gap-1 cursor-pointer"
                  onClick={() => setIsChatOpen(!isChatOpen)}
                >
                  <div
                    className={`rounded-full ${
                      isChatOpen ? "text-[#004D49]" : "text-[#D4D4D4]"
                    }`}
                  >
                    <BsChatDots className="h-5 w-5 md:h-7 md:w-7" />
                  </div>
                  <span
                    className={`text-xs md:text-sm inter-medium font-normal ${
                      isChatOpen ? "text-[#004D49]" : "text-[#A4A4A4]"
                    }`}
                  >
                    Chat
                  </span>
                </div>

                {/* Settings button */}
                <div
                  className="flex flex-col items-center gap-1 cursor-pointer"
                  onClick={() => setIsSettingsOpen(true)}
                >
                  <div className="rounded-full text-gray-500">
                    <SettingsIcon className="h-5 w-5 md:h-7 md:w-7 text-[#D4D4D4]" />
                  </div>
                  <span className="text-xs md:text-sm inter-medium font-normal text-[#A4A4A4]">
                    Settings
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal for SettingsPopup */}
        {isSettingsOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-white shadow-2xl rounded-2xl bg-opacity-50 w-[550px] mx-auto h-[630px] my-auto">
            <SettingsPopup
              isOpen={isSettingsOpen}
              onClose={() => setIsSettingsOpen(false)}
            />
          </div>
        )}
      </div>

      {/* Chat Sidebar */}
      {isChatOpen && (
        <div className="w-1/3 bg-white border-l border-gray-200 flex flex-col h-[86vh] rounded-xl ">
          <CallChat
            messages={messages}
            onSendMessage={handleSendMessage}
            isChatOpen={isChatOpen}
            setIsChatOpen={setIsChatOpen}
          />
        </div>
      )}
    </div>
  );
}
