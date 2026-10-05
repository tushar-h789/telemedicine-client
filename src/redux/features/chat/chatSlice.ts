import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  file: string;
  file_url: string;
}

export interface Message {
  id: string;
  message: string;
  created_at: string;
  status: "PENDING" | "SENT" | "DELIVERED" | "READ";
  sender: {
    id: string;
    name: string;
    avatar?: string | null;
    avatar_url?: string | null;
  };
  receiver: {
    id: string;
    name: string;
    avatar?: string | null;
    avatar_url?: string | null;
  };
  attachments?: Attachment[];
}

export interface Conversation {
  id: string;
  created_at: string;
  updated_at: string;
  creator_id: string;
  participant_id: string;
  appointment_id: string;
  creator: {
    id: string;
    name: string;
    avatar?: string | null;
    avatar_url?: string | null;
  };
  participant: {
    id: string;
    name: string;
    avatar?: string | null;
    avatar_url?: string | null;
  };
  appointment: any;
  messages: Message[];
  unreadCount?: number;
}

interface ChatState {
  conversations: Conversation[];
  activeConversation: Conversation | null;
  messages: Message[];
  onlineUsers: string[];
  typingUsers: { [conversationId: string]: string[] };
  userStatuses: { [userId: string]: "online" | "offline" | "busy" };
  loading: boolean;
  error: string | null;
}

const initialState: ChatState = {
  conversations: [],
  activeConversation: null,
  messages: [],
  onlineUsers: [],
  typingUsers: {},
  userStatuses: {},
  loading: false,
  error: null,
};

export const fetchConversations = createAsyncThunk(
  "chat/fetchConversations",
  async (_, { getState }) => {
    const token = localStorage.getItem("token");
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/chat/conversation`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch conversations");
    }

    return data.data;
  }
);

export const fetchMessages = createAsyncThunk(
  "chat/fetchMessages",
  async (conversationId: string, { getState }) => {
    const token = localStorage.getItem("token");
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/chat/message?conversation_id=${conversationId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch messages");
    }

    return data.data;
  }
);

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({
    receiver_id,
    conversation_id,
    message,
  }: {
    receiver_id: string;
    conversation_id: string;
    message: string;
  }) => {
    const token = localStorage.getItem("token");
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/chat/message`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ receiver_id, conversation_id, message }),
      }
    );

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to send message");
    }

    return data;
  }
);

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setActiveConversation: (state, action: PayloadAction<Conversation>) => {
      state.activeConversation = action.payload;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      const newMsg = action.payload;

      // Remove any optimistic message that matches sender, content, and is PENDING
      state.messages = state.messages.filter(
        (msg) =>
          !(
            msg.status === "PENDING" &&
            msg.sender.id === newMsg.sender.id &&
            msg.message === newMsg.message
          )
      );

      // Check if the real message already exists (by id)
      const existingMessage = state.messages.find(
        (msg) => msg.id === newMsg.id
      );
      if (!existingMessage) {
        state.messages.push(newMsg);

        // Update conversation's last message and timestamp
        const conversation = state.conversations.find(
          (c) => c.id === state.activeConversation?.id
        );
        if (conversation) {
          conversation.messages = [newMsg];
          conversation.updated_at = newMsg.created_at;

          // Move conversation to top if it's not already there
          const conversationIndex = state.conversations.findIndex(
            (c) => c.id === conversation.id
          );
          if (conversationIndex > 0) {
            state.conversations.splice(conversationIndex, 1);
            state.conversations.unshift(conversation);
          }
        }
      }
    },
    updateConversationLastMessage: (
      state,
      action: PayloadAction<{ conversationId: string; message: Message }>
    ) => {
      const { conversationId, message } = action.payload;
      const conversation = state.conversations.find(
        (c) => c.id === conversationId
      );

      if (conversation) {
        // Update the conversation's last message and timestamp
        conversation.messages = [message];
        conversation.updated_at = message.created_at;

        // Move conversation to top
        const conversationIndex = state.conversations.findIndex(
          (c) => c.id === conversationId
        );
        if (conversationIndex > 0) {
          state.conversations.splice(conversationIndex, 1);
          state.conversations.unshift(conversation);
        } else if (conversationIndex === 0) {
          // Already at top, just update the reference to trigger re-render
          state.conversations[0] = { ...conversation };
        }

        // If it's not the current user's message, increment unread count
        // (This should be handled by the backend, but we can do it optimistically)
        const currentUserId =
          state.activeConversation?.creator_id ||
          state.activeConversation?.participant_id;
        if (
          message.sender.id !== currentUserId &&
          conversationId !== state.activeConversation?.id
        ) {
          conversation.unreadCount = (conversation.unreadCount || 0) + 1;
        }
      }
    },
    updateMessageStatus: (
      state,
      action: PayloadAction<{ messageId: string; status: Message["status"] }>
    ) => {
      const { messageId, status } = action.payload;
      const message = state.messages.find((msg) => msg.id === messageId);
      if (message) {
        message.status = status;
      }
    },
    addConversation: (state, action: PayloadAction<Conversation>) => {
      const exists = state.conversations.find(
        (c) => c.id === action.payload.id
      );
      if (!exists) {
        state.conversations.unshift(action.payload);
      }
    },
    updateUserStatus: (
      state,
      action: PayloadAction<{
        user_id: string;
        status: "online" | "offline" | "busy";
      }>
    ) => {
      const { user_id, status } = action.payload;
      state.userStatuses[user_id] = status;

      // Also update onlineUsers array for backward compatibility
      if (status === "online") {
        if (!state.onlineUsers.includes(user_id)) {
          state.onlineUsers.push(user_id);
        }
      } else {
        state.onlineUsers = state.onlineUsers.filter((id) => id !== user_id);
      }
    },
    setTyping: (
      state,
      action: PayloadAction<{
        conversationId: string;
        userId: string;
        isTyping: boolean;
      }>
    ) => {
      const { conversationId, userId, isTyping } = action.payload;

      if (!state.typingUsers[conversationId]) {
        state.typingUsers[conversationId] = [];
      }

      if (isTyping) {
        if (!state.typingUsers[conversationId].includes(userId)) {
          state.typingUsers[conversationId].push(userId);
        }
      } else {
        state.typingUsers[conversationId] = state.typingUsers[
          conversationId
        ].filter((id) => id !== userId);
      }
    },
    markMessagesAsRead: (
      state,
      action: PayloadAction<{ conversationId: string; userId: string }>
    ) => {
      const { conversationId, userId } = action.payload;
      // Mark all messages in the conversation as read for the current user
      state.messages.forEach((message) => {
        if (message.receiver.id === userId && message.status !== "READ") {
          message.status = "READ";
        }
      });

      // Reset unread count for the conversation
      const conversation = state.conversations.find(
        (c) => c.id === conversationId
      );
      if (conversation) {
        conversation.unreadCount = 0;
      }
    },
    clearMessages: (state) => {
      state.messages = [];
    },
    clearError: (state) => {
      state.error = null;
    },
    moveConversationToTop: (state, action: PayloadAction<string>) => {
      const conversationId = action.payload;
      const conversationIndex = state.conversations.findIndex(
        (c) => c.id === conversationId
      );

      if (conversationIndex > 0) {
        const conversation = state.conversations[conversationIndex];
        // Remove from current position and add to top
        state.conversations.splice(conversationIndex, 1);
        state.conversations.unshift(conversation);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload;
      })
      .addCase(fetchConversations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch conversations";
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.messages = action.payload;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        // Do nothing here! The real message will be added via WebSocket event.
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.error = action.error.message || "Failed to send message";
      });
  },
});

export const {
  setActiveConversation,
  addMessage,
  updateConversationLastMessage,
  updateMessageStatus,
  addConversation,
  updateUserStatus,
  setTyping,
  markMessagesAsRead,
  clearMessages,
  clearError,
  moveConversationToTop,
} = chatSlice.actions;

export default chatSlice.reducer;
