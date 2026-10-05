// app/messages/_components/message-interface.tsx
"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Mic, MoveUp, X, Paperclip } from "lucide-react";
import Modal from "react-modal";
import { useUser } from "./user-context";
import SocketService from "@/src/services/socket.service";

import { decodeToken } from "@/src/utils/jwtDecode";

interface Message {
  id: number;
  text: string;
  sender: string;
  timestamp: Date;
  isAudio?: boolean;
  isVideo?: boolean;
  audioDuration?: string;
  audioUrl?: string;
  videoUrl?: string;
  imageUrl?: string;
  userId?: string; // Added userId to identify message sender
}

interface MessageProps {
  onSendMessage?: (audioUrl: string | null, message: string) => void;
  isChatOpen?: boolean;
  setIsChatOpen?: (isOpen: boolean) => void;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MessageInterface: React.FC<MessageProps> = ({
  onSendMessage: propOnSendMessage,
  // isChatOpen = true,
  // setIsChatOpen = () => {}
}) => {
  const { selectedUser } = useUser();
  const [message, setMessage] = useState("");
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  // const [conversationCreated, setConversationCreated] = useState(false);
  const socketService = SocketService.getInstance();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messageContainerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Initialize messages based on selected user
  const [messagesState, setMessagesState] = useState<Message[]>([]);

  // Load initial messages when component mounts and when selected user changes
  useEffect(() => {
    if (selectedUser) {
      const userMessages = getUserMessages(selectedUser.name);
      setMessagesState(userMessages);
    }
  }, [selectedUser]);

  // Get user-specific messages
  const getUserMessages = (userName: string): Message[] => {
    // This would typically come from an API or database
    const messagesByUser: Record<string, Message[]> = {
      "John Doe": [
        {
          id: 1,
          text: "This is really amazing game!",
          sender: "other",
          timestamp: new Date(),
          userId: "John Doe",
        },
        {
          id: 2,
          text: "I just wanted to let everyone know that Kira won her game today. She even got her first goal!",
          sender: "other",
          timestamp: new Date(),
          userId: "John Doe",
        },
        {
          id: 3,
          text: "",
          sender: "me",
          timestamp: new Date(),
          isAudio: true,
          audioDuration: "00:40",
          userId: "me",
        },
      ],
 
    };

    // Return messages for the selected user or default empty array
    return messagesByUser[userName] || [];
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current && messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  }, [messagesState]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      socketService.connect(token);
    }

    return () => {
      socketService.disconnect();
    };
  }, []);

  useEffect(() => {
    if (selectedUser?.conversationId) {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const decodedToken = decodeToken(token);
        const currentUserId = decodedToken?.sub;

        if (currentUserId && selectedUser.conversationId) {
          // setConversationCreated(true);
          
          // Join the conversation room with proper data
          socketService.emit('joinRoom', {
            conversationId: selectedUser.conversationId,
            userId: currentUserId
          });
          
          socketService.on('newMessage', (newMessage) => {
            const formattedMessage: Message = {
              id: Date.now(),
              text: newMessage?.['content'],
              sender: newMessage?.['sender'] === currentUserId ? 'me' : 'other',
              timestamp: new Date(),
              userId: newMessage?.['sender']
            };
            
            setMessagesState(prev => [...prev, formattedMessage]);
          });

          return () => {
            socketService.off('newMessage');
            socketService.emit('leaveRoom', selectedUser.conversationId);
          };
        }
      } catch (error) {
        console.error('Token decode error:', error);
      }
    }
  }, [selectedUser]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() && !selectedImages.length) return;

    if (selectedImages.length > 0) {
      // Handle image messages
      selectedImages.forEach((file) => {
        const fileUrl = URL.createObjectURL(file);
        const messageData = {
          conversationId: selectedUser.conversationId,
          content: "",
          type: "image",
          file: fileUrl,
          sender: "me",
        };
        socketService.emit('sendMessage', messageData);
      });
      setSelectedImages([]);
    }

    if (message.trim()) {
      const messageData = {
        conversationId: selectedUser.conversationId,
        content: message,
        type: "text",
        sender: "me",
      };

      // Emit message through socket
      socketService.emit('sendMessage', messageData);
      setMessage('');
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files);
      setSelectedImages((prevImages) => [...prevImages, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages((prevImages) => prevImages.filter((_, i) => i !== index));
  };

  const handlePaperclipClick = () => {
    fileInputRef.current?.click();
  };

  const startVoiceMessage = async () => {
    if (isRecording) return; // Prevent starting a new recording if already recording

    setIsRecording(true);
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);

    mediaRecorderRef.current.ondataavailable = (event) => {
      audioChunksRef.current.push(event.data);
    };

    mediaRecorderRef.current.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" });
      audioChunksRef.current = []; // Clear the chunks for the next recording
      const audioUrl = URL.createObjectURL(audioBlob); // Create a URL for the recorded audio
      onSendMessage(audioUrl, ""); // Send the recorded audio
    };

    mediaRecorderRef.current.start();
    console.log("Voice message recording started");
  };

  const stopVoiceMessage = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      console.log("Voice message recording stopped");
    }
  };

  const playAudioMessage = (audioUrl: string) => {
    const audio = new Audio(audioUrl);
    audio.play();
  };

  const onSendMessage = (audioUrl: string | null, message: string) => {
    // If prop is provided, call it
    if (propOnSendMessage) {
      propOnSendMessage(audioUrl, message);
    }

    const newMessage: Message = {
      id: Date.now(),
      text: audioUrl ? "" : message,
      sender: "me",
      timestamp: new Date(),
      isAudio: !!audioUrl,
      audioDuration: audioUrl ? "00:00" : undefined,
      audioUrl: audioUrl || undefined,
      userId: "me",
    };

    setMessagesState((prevMessages) => [...prevMessages, newMessage]);
    if (audioUrl) {
      playAudioMessage(audioUrl);
    }
  };

  const openImageModal = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setIsImageModalOpen(true);
  };

  const closeImageModal = () => {
    setIsImageModalOpen(false);
    setSelectedImage(null);
  };

  // Function to get the appropriate profile image based on user ID
  const getProfileImage = (userId: string) => {
    // In a real app, this would be more sophisticated
    // For now, just return the selected user's image for 'other' messages
    return userId === "me"
      ? "/img/profile-details/profile.png"
      : selectedUser.img;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages container */}
      <div
        ref={messageContainerRef}
        className="flex-1 overflow-y-auto p-2 md:p-4 max-h-[calc(100vh-200px)]"
        style={{ scrollBehavior: "smooth" }}
      >
        {messagesState.map((msg) => (
          <div
            key={msg.id}
            className={`mb-4 max-w-[75%] md:max-w-xs flex ${
              msg.sender === "me" ? "ml-auto flex-row-reverse" : ""
            }`}
          >
            <div
              className="w-6 h-6 rounded-full overflow-hidden ml-2"
              style={{ flexShrink: 0 }}
            >
              <Image
                src={getProfileImage(msg.userId || msg.sender)}
                alt="Profile"
                width={24}
                height={24}
                className="object-cover"
              />
            </div>
            {msg.isVideo ? (
              <video controls className="max-w-[300px]">
                <source src={msg.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : msg.isAudio ? (
              <div className="bg-gray-100 p-2 rounded-md flex items-center gap-2">
                {/* <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 rounded-full bg-blue-500 p-0 flex items-center justify-center"
                >
                  <span className="text-white text-xs">▶</span>
                </Button> */}
                <div className="flex-1">
                  <div className="w-full h-2 bg-blue-200 rounded-full">
                    <div className="h-full w-3/4  rounded-full"></div>
                  </div>
                </div>
                <span className="text-xs text-gray-500">
                  {msg.audioDuration}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 rounded-full bg-blue-500 p-0 flex items-center justify-center"
                  onClick={() => msg.audioUrl && playAudioMessage(msg.audioUrl)}
                >
                  <span className="text-white text-xs">▶</span>
                </Button>
              </div>
            ) : msg.imageUrl ? (
              <div
                className="p-3 rounded-lg bg-gray-100 max-w-[300px]"
                onClick={() => msg.imageUrl && openImageModal(msg.imageUrl)}
              >
                <Image
                  src={msg.imageUrl}
                  alt="Sent Image"
                  className="object-cover rounded-md"
                  width={300}
                  height={200}
                />
              </div>
            ) : (
              <div
                className={`p-3 rounded-lg ${
                  msg.sender === "me"
                    ? "bg-[#004D49] text-white text-right"
                    : "bg-[#f6f8f8] text-[#004D49]"
                } w-auto`}
              >
                <p className="inter text-sm font-normal leading-[22px] break-words text-left ">
                  {msg.text}
                </p>
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Image Modal */}
      <Modal
        isOpen={isImageModalOpen}
        onRequestClose={closeImageModal}
        contentLabel="Image Modal"
        className=""
        style={{
          content: {
            maxWidth: "400px",
            margin: "auto",
            height: "450px",
            overflow: "hidden",
          },
        }}
      >
        <div className="flex flex-col items-end pb-2 ">
          <button onClick={closeImageModal}>
            <X className="h-5 w-5 my-2" />
          </button>
          {selectedImage && (
            <Image
              src={selectedImage}
              alt="Preview"
              layout="responsive"
              width={500}
              height={500}
              className="max-w-[500px] max-h-[500px] object-contain"
            />
          )}
        </div>
      </Modal>

      {/* Message input section */}
      <div className="sticky bottom-0 bg-white px-2 md:px-4 py-3 border-t border-gray-200">
        {/* Selected images display */}
        {selectedImages.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {selectedImages.map((image, index) => (
              <div key={index} className="relative">
                <Image
                  src={URL.createObjectURL(image)}
                  alt="Selected"
                  className="h-16 w-16 object-cover rounded-md"
                  width={64}
                  height={64}
                />
                <button
                  type="button"
                  className="absolute top-0 right-0 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center"
                  onClick={() => removeImage(index)}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input form */}
        <form
          onSubmit={handleSendMessage}
          className="flex items-center gap-1 md:gap-2 w-full"
        >
          <div className="relative w-full flex items-center">
            <input
              type="text"
              placeholder="Enter message..."
              className="flex-1 py-2 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#004D49] placeholder:text-[#004D49] placeholder:font-normal placeholder:leading-[22px] placeholder:text-sm placeholder:pl-0 w-full pl-10"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              className="hidden"
              multiple
              onChange={handleImageChange}
            />

            {/* Fixed paperclip icon */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 text-[#004D49]"
              onClick={handlePaperclipClick}
            >
              <Paperclip className="h-4 w-4" />
            </Button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full bg-[#004D49] text-white cursor-pointer transition-transform duration-200"
            onClick={isRecording ? stopVoiceMessage : startVoiceMessage}
          >
            {isRecording ? (
              <X className="h-5 w-5" />
            ) : (
              <Mic className="h-5 w-5" />
            )}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full bg-[#004D49] text-white cursor-pointer"
            onClick={handleSendMessage}
          >
            <MoveUp className="h-5 w-5" />
          </Button>
        </form>
      </div>
    </div>
  );
};

export default MessageInterface;
