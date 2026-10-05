"use client";
import { useAppDispatch, useAppSelector } from "./../redux/hooks";
import { useCallback, useEffect, useState } from "react";

import {
  fetchConversations,
  fetchMessages,
  sendMessage,
  setActiveConversation,
  clearMessages,
  markMessagesAsRead,
  moveConversationToTop,
  addMessage,
} from "@/src/redux/features/chat/chatSlice";
import { chatService } from "@/src/services/chatService";
import { getCurrentUser } from "../redux/features/auth/authSlice";
import authApi from "@/src/redux/features/auth/authApi";

export const useChat = () => {
  const dispatch = useAppDispatch();
  const { data: user } = authApi.useMeQuery(null);
  const {
    conversations,
    activeConversation,
    messages,
    onlineUsers,
    typingUsers,
    userStatuses,
    loading,
  } = useAppSelector((state) => state.chat);

  const [isClient, setIsClient] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);

  // Handle client-side initialization
  useEffect(() => {
    setIsClient(true);
  }, []);

  const initializeChat = useCallback(async () => {
    if (!isClient) return;

    const token = localStorage.getItem("token");
    if (!token || isInitialized) return;

    try {
      console.log("[useChat] Initializing chat...");

      // Get current user info
      await dispatch(getCurrentUser()).unwrap();

      // Initialize chat service and get socket instance
      const socketInstance = await chatService.initialize(token);
      setSocket(socketInstance);
      setIsConnected(socketInstance?.connected || false);

      // Fetch conversations
      await dispatch(fetchConversations()).unwrap();

      setIsInitialized(true);
      console.log("[useChat] Chat initialized successfully");
    } catch (error) {
      console.error("[useChat] Failed to initialize chat:", error);
      setIsInitialized(false);
      setIsConnected(false);
    }
  }, [dispatch, isInitialized, isClient]);

  // Monitor connection status
  useEffect(() => {
    if (!isClient) return;

    const checkConnection = () => {
      try {
        setIsConnected(chatService.isConnected());
      } catch (error) {
        console.error("Error checking connection:", error);
        setIsConnected(false);
      }
    };

    const interval = setInterval(checkConnection, 1000);
    return () => clearInterval(interval);
  }, [isClient]);

  // Initialize chat only on client side
  useEffect(() => {
    if (isClient) {
      initializeChat();
    }
  }, [initializeChat, isClient]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (socket) {
        socket.removeAllListeners();
      }
    };
  }, [socket]);

  const markConversationMessagesAsRead = useCallback(
    async (conversationId: string) => {
      if (!user) return;

      try {
        // Mark all unread messages in this conversation as read
        const unreadMessages = messages.filter(
          (msg) => msg.receiver.id === user?.data?.id && msg.status !== "READ"
        );

        // Mark messages as read via API and WebSocket
        for (const msg of unreadMessages) {
          await chatService.markMessageAsRead(msg.id);
        }

        // Update Redux state
        dispatch(
          markMessagesAsRead({ conversationId, userId: user?.data?.id })
        );
      } catch (error) {
        console.error("[useChat] Failed to mark messages as read:", error);
      }
    },
    [messages, user, dispatch]
  );

  const selectConversation = useCallback(
    async (conversation: any) => {
      dispatch(setActiveConversation(conversation));
      dispatch(clearMessages());

      // Join the conversation room
      chatService.joinRoom(conversation.id);

      try {
        // Fetch messages for this conversation
        await dispatch(fetchMessages(conversation.id)).unwrap();

        // Mark messages as read after a short delay
        setTimeout(() => {
          markConversationMessagesAsRead(conversation.id);
        }, 1000);
      } catch (error) {
        console.error("[useChat] Failed to fetch messages:", error);
      }
    },
    [dispatch, markConversationMessagesAsRead]
  );

  // Convert markdown-style formatting to HTML for display
  const convertToHtml = (text: string): string => {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>") // Bold
      .replace(/\*(.*?)\*/g, "<i>$1</i>") // Italic
      .replace(/\n/g, "<br>"); // Line breaks
  };

  const sendChatMessage = useCallback(
    async (message: string) => {
      if (!activeConversation || !user) return;
      console.log("[useChat] Sending message:", message);

      const receiverId =
        activeConversation.creator_id === user?.data?.id
          ? activeConversation.participant_id
          : activeConversation.creator_id;

      try {
        // Create optimistic message for immediate UI update
        const optimisticMessage = {
          id: `temp-${Date.now()}`,
          message: message.trim(),
          created_at: new Date().toISOString(),
          status: "PENDING" as const,
          sender: {
            id: user?.data?.id,
            name: user?.data?.name,
            avatar: user?.data?.avatar,
            avatar_url: user?.data?.avatar_url,
          },
          receiver: {
            id: receiverId,
            name:
              activeConversation.creator_id === user?.data?.id
                ? activeConversation.participant.name
                : activeConversation.creator.name,
            avatar: null,
            avatar_url: null,
          },
        };

        // Add optimistic message to UI
        dispatch(addMessage(optimisticMessage));

        // Move conversation to top immediately
        dispatch(moveConversationToTop(activeConversation.id));

        // Send message via Redux action
        await dispatch(
          sendMessage({
            receiver_id: receiverId,
            conversation_id: activeConversation.id,
            message: message.trim(),
          })
        ).unwrap();

        // Move conversation to top again after successful send
        dispatch(moveConversationToTop(activeConversation.id));
      } catch (error) {
        console.error("[useChat] Failed to send message:", error);
        throw error;
      }
    },
    [activeConversation, user, dispatch]
  );

  const sendMessageWithAttachments = useCallback(
    async (message: string, files: File[]) => {
      if (!activeConversation || !user || !localStorage.getItem("token"))
        return;

      const receiverId =
        activeConversation.creator_id === user?.data?.id
          ? activeConversation.participant_id
          : activeConversation.creator_id;

      try {
        // Convert markdown formatting to HTML for storage
        const htmlMessage = message.trim() ? convertToHtml(message) : "";

        // Create optimistic attachments for UI
        const optimisticAttachments = files.map((file, index) => ({
          id: `temp-attachment-${Date.now()}-${index}`,
          name: file.name,
          type: file.type,
          size: file.size,
          file: `temp-${file.name}`,
          file_url: file.type.startsWith("image/")
            ? URL.createObjectURL(file)
            : "",
        }));

        // Create optimistic message for immediate UI update
        const optimisticMessage = {
          id: `temp-${Date.now()}`,
          message: htmlMessage,
          created_at: new Date().toISOString(),
          status: "PENDING" as const,
          sender: {
            id: user?.data?.id,
            name: user?.data?.name,
            avatar: user?.data?.avatar,
            avatar_url: user?.data?.avatar_url,
          },
          receiver: {
            id: receiverId,
            name:
              activeConversation.creator_id === user?.data?.id
                ? activeConversation.participant.name
                : activeConversation.creator.name,
            avatar: null,
            avatar_url: null,
          },
          attachments: optimisticAttachments,
        };

        // Add optimistic message to UI immediately
        dispatch(addMessage(optimisticMessage));

        // Move conversation to top immediately for optimistic UI update
        dispatch(moveConversationToTop(activeConversation.id));

        const formData = new FormData();

        // Add required fields to form data
        formData.append("receiver_id", receiverId);
        formData.append("conversation_id", activeConversation.id);

        if (htmlMessage) {
          formData.append("message", htmlMessage);
        }

        // Add all files as attachments
        files.forEach((file) => {
          formData.append("attachment", file);
        });

        console.log(
          "Sending form data with conversation_id:",
          activeConversation.id
        );

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/chat/message?conversation_id=${activeConversation.id}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: formData,
          }
        );

        const data = await response.json();

        if (!data.success) {
          console.error("Backend error response:", data);
          throw new Error(
            data.message?.message ||
              data.message ||
              "Failed to send message with attachments"
          );
        }

        console.log("Message sent successfully:", data);

        // Move conversation to top again after successful send
        dispatch(moveConversationToTop(activeConversation.id));

        // Clean up optimistic attachment URLs
        optimisticAttachments.forEach((attachment) => {
          if (attachment.file_url && attachment.file_url.startsWith("blob:")) {
            URL.revokeObjectURL(attachment.file_url);
          }
        });

        // The real message should appear via WebSocket, which will replace the optimistic one
      } catch (error) {
        console.error("Failed to send message with attachments:", error);
        throw error;
      }
    },
    [activeConversation, user]
  );

  const startTyping = useCallback(() => {
    if (!activeConversation || !user) return;

    const receiverId =
      activeConversation.creator_id === user?.data?.id
        ? activeConversation.participant_id
        : activeConversation.creator_id;

    console.log("[useChat] Start typing:", {
      conversationId: activeConversation.id,
      receiverId,
    });
    chatService.startTyping(activeConversation.id, receiverId);
  }, [activeConversation, user]);

  const stopTyping = useCallback(() => {
    if (!activeConversation || !user) return;

    const receiverId =
      activeConversation.creator_id === user?.data?.id
        ? activeConversation.participant_id
        : activeConversation.creator_id;

    chatService.stopTyping(activeConversation.id, receiverId);
  }, [activeConversation, user]);

  const isUserOnline = useCallback(
    (userId: string) => {
      return userStatuses[userId] === "online" || onlineUsers.includes(userId);
    },
    [onlineUsers, userStatuses]
  );

  const getUserStatus = useCallback(
    (userId: string) => {
      return userStatuses[userId] || "offline";
    },
    [userStatuses]
  );

  const getTypingUsers = useCallback(
    (conversationId: string) => {
      return typingUsers[conversationId] || [];
    },
    [typingUsers]
  );

  // Handle page visibility changes for user status
  useEffect(() => {
    if (!isClient) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        chatService.updateUserStatus("offline");
      } else {
        chatService.updateUserStatus("online");
      }
    };

    const handleBeforeUnload = () => {
      chatService.updateUserStatus("offline");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isClient]);

  return {
    conversations,
    activeConversation,
    messages,
    loading,
    initializeChat,
    selectConversation,
    sendChatMessage,
    sendMessageWithAttachments,
    startTyping,
    stopTyping,
    isUserOnline,
    getUserStatus,
    getTypingUsers,
    markConversationMessagesAsRead,
    isInitialized,
    isConnected,
  };
};
