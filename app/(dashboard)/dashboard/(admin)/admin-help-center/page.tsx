"use client";

import React, { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, CircleHelp } from "lucide-react";
import profileOne from "@/public/img/help-center/profile-1.png";
import profileTwo from "@/public/img/help-center/profile-2.png";

interface Message {
  id: number;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
}

const HelpCenter = () => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageContainerRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "Cody Fisher",
      avatar: profileOne.src,
      content: "Hi Support Team\n\nI'm experiencing an issue while trying to reschedule a patient's appointment. Every time I attempt to update the appointment details, I receive an error message preventing the changes from being saved. I've already tried refreshing the page, clearing my cache, and checking the doctor's availability, but the issue persists.Could you please investigate this and provide a solution? If needed, I can share screenshots or additional details. This is quite urgent, as the patient is waiting for confirmation.Looking forward to your prompt assistance.\n\nThank You!",
      timestamp: "2 days ago"
    },
    {
      id: 2,
      sender: "Marvin McKinney",
      avatar: profileTwo.src,
      content: "Hi Cody Fisher,\n\nThank you for reaching out. I'm sorry for the trouble you're experiencing while rescheduling the appointment. To assist you better, could you share the patient's name or appointment ID, the exact error message you're seeing, and the new date and time you're trying to schedule?\n\nIn the meantime, please try clearing your browser cache, refreshing the page, or using a different browser or device to see if that helps. Also, please ensure the doctor is available at the selected time.If the issue persists, let me know, and I'll look into it right away. I appreciate your patience and will do my best to resolve this as soon as possible.\n\nBest regards,\nSupport Team",
      timestamp: "2 days ago"
    }
  ]);

  const [newMessage, setNewMessage] = useState("");

  // Auto-scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === "") return;
    
    const userMessage: Message = {
      id: messages.length + 1,
      sender: "You",
      avatar: profileOne.src,
      content: newMessage,
      timestamp: "Just now"
    };
    
    setMessages([...messages, userMessage]);
    setNewMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] bg-gray-50">
      {/* Header */}
      <div className="p-6 bg-[#F5F5F6]">
        <h1 className="text-2xl font-normal leading-[36px] dmSerif text-[#00201F]">Help & Center</h1>
        <p className="text-base font-normal leading-[24px] inter text-[#A4A4A4]">
          there is the latest update for the last 7 days. check now
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto" ref={messageContainerRef}>
        {/* Help Center Label */}
        <div className="flex items-center gap-2 p-4 text-gray-700">
          <CircleHelp className="w-5 h-5 text-emerald-700" />
          <span className="font-medium">Help Center</span>
        </div>

        {/* Messages */}
        <div className="space-y-6 p-4">
          {messages.map((message) => (
            <Card key={message.id} className="p-4 border-none border-b border-[#DCE4E8]">
              <div className="flex gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={message.avatar} />
                  <AvatarFallback className="bg-gray-200">
                    {message.sender.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1 flex-1">
                  <div className="flex flex-col pb-2">
                    <h3 className="font-semibold inter text-[#070707] text-base leading-[26px]">
                      {message.sender}
                    </h3>
                    <span className="text-sm text-[#777980] inter font-normal leading-[23px]">
                      {message.timestamp}
                    </span>
                  </div>
                  <div className="space-y-2 text-base text-[#1E1E1E] inter font-normal leading-[26px]">
                    {message.content.split('\n').map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {/* Invisible element to scroll to */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="p-4 bg-white">
        <div className="flex items-center gap-2">
          <Input 
            placeholder="Enter message..." 
            className="flex-1 bg-gray-50 border-gray-200"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />
         
          <Button 
            size="icon" 
            className="rounded-full bg-emerald-700 hover:bg-emerald-800"
            onClick={handleSendMessage}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;