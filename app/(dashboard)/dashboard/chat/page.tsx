"use client";
import React, { useEffect } from "react";

import ChatLayout from "./_components/ChatLayout";
import { useChat } from "../../../../src/hooks/useChat";

const ChatPage = () => {
  const { initializeChat } = useChat();

  useEffect(() => {
    initializeChat();
  }, [initializeChat]);

  return (
    <div>
      <ChatLayout />
    </div>
  );
};

export default ChatPage;
