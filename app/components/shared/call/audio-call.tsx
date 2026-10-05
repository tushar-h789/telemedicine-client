"use client";

import { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/src/redux/store";
import { setCallActive } from "@/src/redux/features/call/callSlice";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PhoneIcon, Settings } from "lucide-react";
import { IoMdMic, IoMdMicOff } from "react-icons/io";
import { FiVideo } from "react-icons/fi";
import { BsChatDots } from "react-icons/bs";
import SettingsPopup from "./settings-popup";
import CallChat from "./call-chat";
import { useWebRTC } from "@/src/hooks/use-webrtc";
import { webRTCService } from "@/src/services/webrtc-service";
import { useAppSelector } from "@/src/redux/hooks";
import authApi from "@/src/redux/features/auth/authApi";

interface Message {
  id: number;
  text: string;
  sender: string;
  timestamp: Date;
  isAudio?: boolean;
  audioDuration?: string;
  audioUrl?: string;
}

export default function AudioCall() {
  // Redux state
  const callUser = useSelector((state: RootState) => state.call.user);

  const { data: user } = authApi.useMeQuery(null);
  console.log("user", user);

  console.log("callUser", callUser);
  const callType = useAppSelector((state: RootState) => state.call.callType);

  const { isMuted, isRecording } = useSelector(
    (state: RootState) => state.webRTC
  );
  const dispatch = useDispatch();

  // WebRTC actions and status
  const {
    endCall,
    toggleMute,
    toggleCamera,
    startRecording,
    stopRecording,
    callStatus,
  } = useWebRTC();

  // Callback refs for media elements
  const remoteVideoRef = useCallback(
    (node: HTMLVideoElement | null) => {
      if (node && webRTCService.remoteStream) {
        node.srcObject = webRTCService.remoteStream;
        node.play().catch(console.error);
        console.log("[Video] Setting remote video element");
        webRTCService.setVideoElements(
          webRTCService.localVideoElement || node,
          node
        );
      }
    },
    [webRTCService.remoteStream]
  );

  const localVideoRef = useCallback(
    (node: HTMLVideoElement | null) => {
      if (node && webRTCService.localStream) {
        node.srcObject = webRTCService.localStream;
        node.play().catch(console.error);
        console.log("[Video] Setting local video element");
        webRTCService.setVideoElements(
          node,
          webRTCService.remoteVideoElement || node
        );
      }
    },
    [webRTCService.localStream]
  );

  const remoteAudioRef = useCallback(
    (node: HTMLAudioElement | null) => {
      if (node && webRTCService.remoteStream) {
        node.srcObject = webRTCService.remoteStream;
        node.play().catch(console.error);
      }
    },
    [webRTCService.remoteStream]
  );

  // UI state
  const [callTime, setCallTime] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  // Manage call timer
  useEffect(() => {
    setTimerActive(callStatus === "inprogress" || callStatus === "accepted");
  }, [callStatus]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (timerActive) timer = setInterval(() => setCallTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [timerActive]);

  useEffect(() => {
    if (callStatus === "idle" || callStatus === "ended") {
      setCallTime(0);
      setTimerActive(false);
    }
  }, [callStatus]);

  const formatTime = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const getConnectionStatus = () => {
    switch (callStatus) {
      case "calling":
        return "Calling...";
      case "ringing":
        return "Ringing...";
      case "connecting":
        return "Connecting...";
      case "inprogress":
      case "accepted":
        return formatTime(callTime);
      default:
        return "";
    }
  };

  // Handlers
  const handleEndCall = () => {
    endCall();
    dispatch(setCallActive(false));
  };
  const handleToggleMute = () => toggleMute(!isMuted);
  const handleToggleCamera = () => toggleCamera();
  const handleToggleRecording = () => {
    console.log("[Recording] Checking video elements:", {
      localVideo: !!webRTCService.localVideoElement,
      remoteVideo: !!webRTCService.remoteVideoElement,
      localStream: !!webRTCService.localStream,
      remoteStream: !!webRTCService.remoteStream,
    });

    if (!webRTCService.localVideoElement || !webRTCService.remoteVideoElement) {
      console.error("[Recording] Video elements not set up for recording");
      return;
    }

    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };
  const handleSendMessage = (audioUrl: string | null, text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        text: audioUrl ? "" : text,
        sender: "me",
        timestamp: new Date(),
        isAudio: !!audioUrl,
        audioDuration: audioUrl ? "00:00" : undefined,
        audioUrl: audioUrl || undefined,
      },
    ]);
  };

  // Avatars & roles
  const avatar =
    callUser?.img ||
    callUser?.customer_avatar ||
    "/placeholder.svg?height=200&width=200";

  const isCoach = user?.data?.type === "coach";

  return (
    <div className="relative w-full h-[90vh] bg-black">
      {/* Hidden audio element for both audio and video calls */}
      <audio ref={remoteAudioRef} autoPlay className="hidden" />

      {/* Main display area: video or fallback */}
      {callType === "video" &&
      webRTCService.remoteStream?.getVideoTracks().length ? (
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="w-full h-full object-contain"
        />
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full text-white">
          <Image
            src={avatar}
            alt="User"
            width={128}
            height={128}
            className="rounded-full mb-4"
          />
          <h2 className="text-xl font-medium mb-2">
            {callUser?.name || callUser?.customer_name || "User"}
          </h2>
          <p className="text-sm opacity-70">{getConnectionStatus()}</p>
        </div>
      )}

      {/* PiP local video for video calls */}
      {callType === "video" &&
        webRTCService.localStream?.getVideoTracks().length && (
          <div className="absolute top-5 right-5 w-40 h-32 bg-gray-900 rounded-lg overflow-hidden border-2 border-white shadow-lg z-20">
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
          </div>
        )}

      {/* Controls overlay (unified colors) */}
      <div className="absolute bottom-0 left-0 w-full flex justify-center pb-6 z-10">
        <div className="flex items-center gap-x-6 bg-black/60 rounded-full px-6 py-3">
          {/* Record (coach only) */}
          {isCoach && (
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="icon"
                className={
                  isRecording
                    ? "bg-red-500 text-white"
                    : "border border-red-500 text-red-500"
                }
                onClick={handleToggleRecording}
              >
                {isRecording ? (
                  <div className="w-3 h-3 bg-white rounded-sm" />
                ) : (
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                )}
              </Button>
              <span className="text-xs text-red-500">
                {isRecording ? "Stop" : "Record"}
              </span>
            </div>
          )}
          {/* Mute, end, camera */}
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className={isMuted ? "bg-green-700 text-white" : "bg-white"}
              onClick={handleToggleMute}
            >
              {isMuted ? <IoMdMicOff /> : <IoMdMic />}
            </Button>
            <Button
              size="icon"
              className="bg-red-500 text-white"
              onClick={handleEndCall}
            >
              <PhoneIcon />
            </Button>
            {callType === "video" && (
              <Button
                variant="outline"
                size="icon"
                onClick={handleToggleCamera}
              >
                <FiVideo />
              </Button>
            )}
          </div>
          {/* Chat & settings */}
          <div className="flex items-center gap-6">
            <div
              onClick={() => setIsChatOpen((c) => !c)}
              className="cursor-pointer"
            >
              <BsChatDots
                className={isChatOpen ? "text-green-700" : "text-gray-400"}
                size={24}
              />
            </div>
            <div
              onClick={() => setIsSettingsOpen(true)}
              className="cursor-pointer"
            >
              <Settings className="text-gray-400" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Chat sidebar */}
      {isChatOpen && (
        <div className="absolute top-0 right-0 h-full w-1/3 bg-white border-l border-gray-200 flex flex-col z-50">
          <CallChat
            messages={messages}
            onSendMessage={handleSendMessage}
            isChatOpen={isChatOpen}
            setIsChatOpen={setIsChatOpen}
          />
        </div>
      )}

      {/* Settings popup */}
      <SettingsPopup
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
