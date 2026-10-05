"use client";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setNotifications } from "@/src/redux/features/notification/notificationSlice";
import { fetchNotifications } from "@/src/services/notificationService";
import authApi from "@/src/redux/features/auth/authApi";

export function useNotificationSync() {
  const dispatch = useDispatch();
  const { data: user } = authApi.useMeQuery(null);


  useEffect(() => {
    if (!user?.data?.id) return;
    
    fetchNotifications(user.data.id)
      .then((notifications) => {
        console.log("from notification sync", notifications);
        // Optionally parse reviewCardData for each notification
        notifications.forEach((n: any) => {
          if (
            n.notification_event &&
            typeof n.notification_event.text === "string"
          ) {
            try {
              n.reviewCardData = JSON.parse(n.notification_event.text);
            } catch {}
          }
        });
        dispatch(setNotifications(notifications));
      })
      .catch((err) => {
        console.error("Failed to fetch notifications:", err);
      });
  }, [user, dispatch]);
}
