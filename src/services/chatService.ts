import { socketService } from "@/src/services/socketService";
import { store } from "@/src/redux/store";
import {
  addMessage,
  addConversation,
  updateUserStatus,
  setTyping,
  updateMessageStatus,
  updateConversationLastMessage,
} from "@/src/redux/features/chat/chatSlice";
import { apiService } from "./chat.api.service";

class ChatService {
  private token: string | null = null;
  private isInitialized = false;

  async initialize(token: string) {
    if (this.isInitialized) return;

    try {
      // Ensure socket is connected before proceeding
      const isConnected = await socketService.ensureConnection();
      if (!isConnected) {
        throw new Error("Failed to establish socket connection");
      }

      // Get socket from socketService
      const socket = socketService.getSocket();
      if (!socket) {
        throw new Error("Socket not available");
      }

      this.token = token;
      apiService.setToken(token);
      this.isInitialized = true;

      // Register chat listeners with the global socket service
      socketService.registerChatListener((socket) => {
        this.setupEventListeners(socket);
      });

      console.log("[ChatService] Initialized successfully");
      return socket;
    } catch (error) {
      console.error("[ChatService] Failed to initialize:", error);
      throw error;
    }
  }

  private setupEventListeners(socket: Socket) {
    if (!socket) return;

    console.log("[ChatService] Setting up event listeners");

    // Remove any existing listeners to prevent duplicates
    socket.removeAllListeners();

    // These events are already handled by socketService's base listeners
    // connect, disconnect, connect_error are managed globally

    socket.on("newConversation", ({ conversation }) => {
      store.dispatch(addConversation(conversation));
      this.joinRoom(conversation.id);
    });

    socket.on("message", ({ from, data }) => {
      console.log("[ChatService] Message received:", { from, data });

      // Handle both old format and new format with attachments
      if (data && (data.message || data.data)) {
        const messageData = data.data || data.message;
        const state = store.getState();
        const { activeConversation, conversations } = state.chat;
        const { user } = state.auth;

        // Find the target conversation
        const targetConversationId = messageData.conversation_id;
        const targetConversation = conversations.find(
          (c) => c.id === targetConversationId
        );

        if (!targetConversation) {
          console.warn(
            "Received message for unknown conversation:",
            targetConversationId
          );
          return;
        }

        // Get conversation participants to determine sender/receiver
        let sender = null;
        let receiver = null;

        // Determine sender and receiver based on the 'from' field
        if ((messageData.from || from) === targetConversation.creator_id) {
          sender = targetConversation.creator;
          receiver = targetConversation.participant;
        } else {
          sender = targetConversation.participant;
          receiver = targetConversation.creator;
        }

        // Fallback if we don't have conversation data
        if (!sender) {
          sender = {
            id: messageData.from || from,
            name: "User",
            avatar: null,
            avatar_url: null,
          };
        }

        if (!receiver) {
          receiver = {
            id: user?.id || "unknown",
            name: user?.name || "Recipient",
            avatar: user?.avatar || null,
            avatar_url: user?.avatar_url || null,
          };
        }

        const transformedMessage = {
          id: messageData.id || messageData.message_id,
          message: messageData.body_text || messageData.message || "",
          created_at: messageData.created_at || new Date().toISOString(),
          status: (messageData.status || "SENT") as
            | "PENDING"
            | "SENT"
            | "DELIVERED"
            | "READ",
          sender,
          receiver,
          attachments: messageData.attachments || [],
        };

        // If it's the active conversation, add to messages
        if (
          activeConversation &&
          targetConversationId === activeConversation.id
        ) {
          store.dispatch(addMessage(transformedMessage));
        } else {
          // For non-active conversations, just update the conversation's last message
          store.dispatch(
            updateConversationLastMessage({
              conversationId: targetConversationId,
              message: transformedMessage,
            })
          );
        }

        // Auto-mark as delivered if it's not from the current user
        if (transformedMessage.sender.id !== user?.id) {
          this.updateMessageStatus(transformedMessage.id, "DELIVERED");
        }
      }
    });

    socket.on("userStatusChange", ({ user_id, status }) => {
      store.dispatch(updateUserStatus({ user_id, status }));
    });

    socket.on("userTyping", ({ from, conversationId }) => {
      console.log("[ChatService] User typing:", { from, conversationId });
      store.dispatch(
        setTyping({ conversationId, userId: from, isTyping: true })
      );
    });

    socket.on("userStoppedTyping", ({ from, conversationId }) => {
      store.dispatch(
        setTyping({ conversationId, userId: from, isTyping: false })
      );
    });

    socket.on("joinedRoom", ({ room_id }) => {
      console.log("[ChatService] Joined room:", room_id);
    });

    socket.on("messageStatusUpdated", ({ message_id, status }) => {
      console.log("[ChatService] Message status updated:", message_id, status);
      store.dispatch(updateMessageStatus({ messageId: message_id, status }));
    });

    // Initial setup after connection
    if (socket.connected) {
      this.joinConversations();
      this.updateUserStatus("online");
    }
  }

  joinConversations() {
    const socket = socketService.getSocket();
    if (socket?.connected) {
      socket.emit("joinConversations", {});
    }
  }

  joinRoom(conversationId: string) {
    const socket = socketService.getSocket();
    if (socket?.connected) {
      socket.emit("joinRoom", { room_id: conversationId });
    }
  }

  startTyping(conversationId: string, toUserId: string) {
    const socket = socketService.getSocket();
    if (socket?.connected) {
      socket.emit("typing", { to: toUserId, conversationId });
    }
  }

  stopTyping(conversationId: string, toUserId: string) {
    const socket = socketService.getSocket();
    if (socket?.connected) {
      socket.emit("stopTyping", { to: toUserId, conversationId });
    }
  }

  async updateMessageStatus(messageId: string, status: "DELIVERED" | "READ") {
    try {
      await apiService.updateMessageStatus(messageId, status);
      const socket = socketService.getSocket();
      if (socket?.connected) {
        socket.emit("updateMessageStatus", {
          message_id: messageId,
          status,
        });
      }
    } catch (error) {
      console.error("[ChatService] Failed to update message status:", error);
    }
  }

  async markMessageAsRead(messageId: string) {
    try {
      await apiService.markMessageAsRead(messageId);
      const socket = socketService.getSocket();
      if (socket?.connected) {
        socket.emit("updateMessageStatus", {
          message_id: messageId,
          status: "read",
        });
      }
    } catch (error) {
      console.error("[ChatService] Failed to mark message as read:", error);
    }
  }

  async updateUserStatus(status: "online" | "offline" | "busy") {
    const state = store.getState();
    const { user } = state.auth;

    if (!user) return;

    try {
      await apiService.updateUserStatus(user.id, status);
      const socket = socketService.getSocket();
      if (socket?.connected) {
        socket.emit("userStatusChange", { status });
      }
    } catch (error) {
      console.error("[ChatService] Failed to update user status:", error);
    }
  }

  isConnected(): boolean {
    const socket = socketService.getSocket();
    return socket?.connected || false;
  }
}

export const chatService = new ChatService();
