import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Notification {
  id: string;
  created_at: string;
  updated_at: string;
  status: number;
  sender_id: string;
  receiver_id: string;
  notification_event_id: string;
  entity_id: string;
  read_at: string | null;
  notification_event: {
    id: string;
    type: string;
    text: string; // JSON string, parse for review details
  };
  reviewCardData?: any; // parsed review data if needed
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
}

const initialState: NotificationState = {
  notifications: [],
  unreadCount: 0,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    setNotifications(state, action: PayloadAction<Notification[]>) {
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter((n) => !n.read_at).length;
    },
    addNotification(state, action: PayloadAction<Notification>) {
      // Prevent duplicates
      if (!state.notifications.find((n) => n.id === action.payload.id)) {
        state.notifications.unshift(action.payload);
        if (!action.payload.read_at) state.unreadCount += 1;
      }
    },
    markAsRead(state, action: PayloadAction<string>) {
      const notification = state.notifications.find(
        (n) => n.id === action.payload
      );
      if (notification && !notification.read_at) {
        notification.read_at = new Date().toISOString();
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsRead(state) {
      state.notifications.forEach((n) => {
        n.read_at = n.read_at || new Date().toISOString();
      });
      state.unreadCount = 0;
    },
  },
});

export const { setNotifications, addNotification, markAsRead, markAllAsRead } =
  notificationSlice.actions;

export default notificationSlice.reducer;
