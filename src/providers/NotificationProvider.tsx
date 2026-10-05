"use client";
import React from "react";
import { useNotificationSync } from "@/src/hooks/useNotificationSync";
import { useNotificationSocket } from "@/src/hooks/useNotificationSocket";

export function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useNotificationSync(); // This will fetch notifications on mount
  useNotificationSocket(); // This will fetch notifications on mount

  return <>{children}</>;
}
