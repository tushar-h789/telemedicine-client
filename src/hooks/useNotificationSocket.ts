import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { socketService } from "@/src/services/socketService";
import { addNotification } from "@/src/redux/features/notification/notificationSlice";

export function useNotificationSocket() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Register the listener
    const listener = (socket) => {
      socket.on("newNotification", (data) => {
        console.log("from notification socket", data);
        try {
          // Parse if data is a string
          const notification =
            typeof data === "string" ? JSON.parse(data) : data;

          // Optionally parse notification_event.text for review details
          if (
            notification.notification_event &&
            typeof notification.notification_event.text === "string"
          ) {
            try {
              notification.reviewCardData = JSON.parse(
                notification.notification_event.text
              );
            } catch {
              // ignore parse error
            }
          }

          dispatch(addNotification(notification));
        } catch (err) {
          console.error("Failed to handle newNotification event:", err);
        }
      });
    };

    socketService.registerChatListener(listener);

    // Cleanup: remove listener on unmount
    return () => {
      const socket = socketService.getSocket();
      if (socket) socket.off("newNotification");
    };
  }, [dispatch]);
}
