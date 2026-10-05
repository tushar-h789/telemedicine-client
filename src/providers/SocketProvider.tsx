"use client";

import { useEffect, useState } from "react";
import { socketService } from "@/src/services/socketService";

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const initializeSocket = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          await socketService.initialize(token);
          const socket = socketService.getSocket();
          if (socket) {
            console.log("[SocketProvider] Socket initialized:", socket.id);
            window.dispatchEvent(
              new CustomEvent("socketReady", {
                detail: { socketId: socket.id },
              })
            );
          }
        } catch (error) {
          console.error("[SocketProvider] Failed to initialize socket:", error);
        }
      }
    };

    initializeSocket();

    const handleStorageChange = async (e: StorageEvent) => {
      if (e.key === "token") {
        if (e.newValue) {
          await socketService.initialize(e.newValue);
        } else {
          socketService.disconnect();
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [isClient]);

  // Only render children when on client side
  if (!isClient) {
    return null;
  }

  return <>{children}</>;
}
