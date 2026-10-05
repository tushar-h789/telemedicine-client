"use client";
import { useChat } from "../../../../../src/hooks/useChat";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { chatService } from "@/src/services/chatService";
import { useState, useEffect } from "react";
import { Phone, Video, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "../../../../../src/redux/hooks";
import authApi from "@/src/redux/features/auth/authApi";

export default function ChatWindow() {
  const { data: user } = authApi.useMeQuery(null);

  const { activeConversation } = useAppSelector((state) => state.chat);

  const { isUserOnline } = useChat();
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const checkConnection = () => {
      try {
        setIsConnected(chatService.isConnected());
      } catch (error) {
        console.error("Error checking connection:", error);
        setIsConnected(false);
      }
    };

    checkConnection();

    const interval = setInterval(checkConnection, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAudioCall = () => {
    console.log(
      "Audio call initiated with:",
      activeConversation?.participant?.name || activeConversation?.creator?.name
    );
    // TODO: Implement audio call logic
  };

  const handleVideoCall = () => {
    console.log(
      "Video call initiated with:",
      activeConversation?.participant?.name || activeConversation?.creator?.name
    );
    // TODO: Implement video call logic
  };

  if (!activeConversation || !user) return null;

  const otherUser =
    activeConversation.creator_id === user?.data?.id
      ? activeConversation.participant
      : activeConversation.creator;

  const isOnline = isUserOnline(otherUser.id);

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              {otherUser.avatar_url ? (
                <img
                  src={otherUser.avatar_url || "/placeholder.svg"}
                  alt={otherUser.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 bg-[#004D49] rounded-full flex items-center justify-center text-white font-semibold">
                  {otherUser.name.charAt(0).toUpperCase()}
                </div>
              )}
              {isOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">{otherUser.name}</h3>
              <p className="text-sm text-gray-500">
                {isOnline ? "Online" : "Offline"}
              </p>
            </div>
          </div>

          {/* Call Buttons and Status */}
          <div className="flex items-center space-x-3">
            {/* Audio Call Button */}
            <Button
              onClick={handleAudioCall}
              variant="outline"
              size="sm"
              className="p-2 hover:bg-[#004D49] hover:text-white border-[#004D49] text-[#004D49] cursor-pointer"
              disabled={!isOnline}
            >
              <Phone className="w-4 h-4" />
            </Button>

            {/* Video Call Button */}
            <Button
              onClick={handleVideoCall}
              variant="outline"
              size="sm"
              className="p-2 hover:bg-[#004D49] hover:text-white border-[#004D49] text-[#004D49] cursor-pointer"
              disabled={!isOnline}
            >
              <Video className="w-4 h-4" />
            </Button>

            {/* Connection Status */}
            <div className="hidden md:flex items-center space-x-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  isConnected ? "bg-green-500" : "bg-red-500"
                }`}
              ></div>
              <span className="text-xs text-gray-500">
                {isConnected ? "Connected" : "Disconnected"}
              </span>
            </div>

            {/* More Options */}
            <Button
              variant="ghost"
              size="sm"
              className="p-2 text-gray-500 hover:text-[#004D49] cursor-pointer"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden h-0 bg-[#f6f8f8]">
        <MessageList />
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200">
        {user?.data?.type !== "admin" ? (
          <MessageInput />
        ) : (
          <div className="p-4 text-center text-gray-500 text-sm bg-[#f6f8f8]">
            <p>
              Admin view mode - You cannot send messages in this conversation
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
