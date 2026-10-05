"use client";

import { useEffect, useState } from "react";
import { useWebRTC } from "@/src/hooks/use-webrtc";
import { useSelector } from "react-redux";
import { RootState } from "@/src/redux/store";

import IncomingCallModal from "@/app/components/shared/call/incoming-call-modal";
import { useRouter, usePathname } from "next/navigation";
import { socketService } from "@/src/services/socketService";

export function GlobalCallHandler() {
  const router = useRouter();
  const pathname = usePathname();
  const { isCallActive } = useSelector((state: RootState) => state.call);
  const [isInitialized, setIsInitialized] = useState(false);

  const { connectSocket, acceptCall, rejectCall, incomingCallData } =
    useWebRTC();

  // Add mount logging
  useEffect(() => {
    console.log("GlobalCallHandler mounted");
  }, []);

  // Initialize socket connection
  useEffect(() => {
    const initializeCallHandler = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        // First ensure socket is connected
        const isConnected = await socketService.ensureConnection();
        console.log("isConnected", isConnected);
        if (!isConnected) {
          console.log("Socket not connected, waiting for connection...");
          return;
        }

        // Then initialize WebRTC
        await connectSocket(token);
        setIsInitialized(true);
        console.log("Call handler initialized successfully");
      } catch (error) {
        console.error("Failed to initialize call handler:", error);
        setIsInitialized(false); // Reset on error
      }
    };

    // Listen for socket ready event
    const handleSocketReady = (event: CustomEvent) => {
      console.log("Socket ready event received:", event.detail);
      setIsInitialized(false); // Reset to allow re-initialization
      initializeCallHandler();
    };

    // Try to initialize immediately
    initializeCallHandler();

    // Listen for socket ready event
    window.addEventListener("socketReady", handleSocketReady as EventListener);

    return () => {
      window.removeEventListener(
        "socketReady",
        handleSocketReady as EventListener
      );
    };
  }, [connectSocket]);

  // Handle accepting an incoming call
  const handleAcceptCall = () => {
    if (incomingCallData) {
      acceptCall(incomingCallData);
      router.push("/dashboard/call");
    }
  };

  // Handle rejecting an incoming call
  const handleRejectCall = () => {
    if (incomingCallData) {
      rejectCall(incomingCallData);
    }
  };

  // Handle call end
  useEffect(() => {
    if (!isCallActive && pathname === "/dashboard/call") {
      // Navigate back to previous page
      router.back();
    }
  }, [isCallActive, pathname, router]);

  return (
    <>
      {/* Incoming Call Modal */}
      <IncomingCallModal
        isOpen={!!incomingCallData}
        callData={incomingCallData}
        onAccept={handleAcceptCall}
        onReject={handleRejectCall}
      />
    </>
  );
}
