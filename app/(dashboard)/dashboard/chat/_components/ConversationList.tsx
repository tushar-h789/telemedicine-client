"use client";
import { useChat } from "../../../../../src/hooks/useChat";
import { formatDistanceToNowStrict } from "date-fns";
import { useEffect } from "react";
import { stripHtml, stripMarkdown } from "@/lib/utils";
import { useAppSelector } from "../../../../../src/redux/hooks";
import authApi from "@/src/redux/features/auth/authApi";
import Image from "next/image";

interface ConversationListProps {
  onSelectConversation?: () => void;
}

// Short time formatter (Messenger style)
const shortTime = (dateString: string | null | undefined) => {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";
    let str = formatDistanceToNowStrict(date, { addSuffix: false });
    // Convert to Messenger-like short form
    str = str
      .replace(" seconds", "s")
      .replace(" second", "s")
      .replace(" minutes", "m")
      .replace(" minute", "m")
      .replace(" hours", "h")
      .replace(" hour", "h")
      .replace(" days", "d")
      .replace(" day", "d")
      .replace(" months", "mo")
      .replace(" month", "mo")
      .replace(" years", "y")
      .replace(" year", "y");
    return str;
  } catch {
    return "";
  }
};

export default function ConversationList({
  onSelectConversation,
}: ConversationListProps) {
  const { data: user } = authApi.useMeQuery(null);
  const { conversations, activeConversation, loading } = useAppSelector(
    (state) => state.chat
  );
  const { selectConversation, isUserOnline } = useChat();

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
    @keyframes slideDown {
      from {
        transform: translateY(-10px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
  `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const getOtherUser = (conversation: any) => {
    // console.log("conversation creator_id", conversation.creator_id);
    // console.log("conversation participant_id", conversation.participant_id);
    // console.log("user id", user?.data?.id);
    // console.log("user", user);
    const data =
      conversation.creator_id === user?.data?.id
        ? conversation.participant
        : conversation.creator;
    // console.log("data", data);
    return data;
  };

  const getLastMessage = (conversation: any) => {
    if (conversation.messages && conversation.messages.length > 0) {
      return conversation.messages[conversation.messages.length - 1];
    }
    return null;
  };

  const handleConversationSelect = (conversation: any) => {
    selectConversation(conversation);
    if (onSelectConversation) {
      onSelectConversation();
    }
  };

  if (loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const sortedConversations = [...conversations].sort((a, b) => {
    const aTime = getLastMessage(a)?.created_at || a.updated_at;
    const bTime = getLastMessage(b)?.created_at || b.updated_at;

    // Safe date parsing for sorting
    const aDate = new Date(aTime || 0);
    const bDate = new Date(bTime || 0);

    if (isNaN(aDate.getTime())) return 1;
    if (isNaN(bDate.getTime())) return -1;

    return bDate.getTime() - aDate.getTime();
  });

  const conversationItemClass = (isActive: boolean) => `
  p-3 mx-2 rounded-lg cursor-pointer transition-all duration-300 ease-in-out transform hover:scale-[1.02] ${
    isActive ? "bg-[#004D49] text-white shadow-lg" : "hover:bg-[#f6f8f8]"
  }
`;

  return (
    <div className="overflow-y-auto h-full scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      <div className="p-3 bg-[#f6f8f8]">
        <h3 className="text-sm font-medium text-[#004D49] uppercase tracking-wider mb-3">
          Conversations
        </h3>
      </div>

      {conversations.length === 0 ? (
        <div className="p-4 text-center text-gray-500">
          <p>No conversations yet</p>
        </div>
      ) : (
        <div className="space-y-1">
          {sortedConversations.map((conversation, index) => {
            const otherUser = getOtherUser(conversation);
            const lastMessage = getLastMessage(conversation);
            const isActive = activeConversation?.id === conversation.id;
            const isOnline = isUserOnline(otherUser.id);

            // Strip HTML and markdown from message preview
            let messagePreview = "";
            let isOwnLastMessage = false;
            if (lastMessage?.message) {
              const htmlStripped = stripHtml(lastMessage.message);
              messagePreview = stripMarkdown(htmlStripped);
              isOwnLastMessage = lastMessage.sender?.id === user?.data?.id;
            }

            const unread =
              conversation.unreadCount && conversation.unreadCount > 0;

            return (
              <div
                key={conversation.id}
                onClick={() => handleConversationSelect(conversation)}
                className={`flex items-start px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  isActive ? "bg-[#004D49] text-white" : "hover:bg-gray-100"
                }`}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: index === 0 ? "slideDown 0.3s ease-out" : "none",
                }}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  {otherUser.avatar_url ? (
                    <Image
                      src={otherUser.avatar_url || "/placeholder.svg"}
                      alt={otherUser.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                      priority={index < 5}
                    />
                  ) : (
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${
                        isActive ? "bg-white text-[#004D49]" : "bg-[#004D49]"
                      }`}
                      title={otherUser.name}
                    >
                      {otherUser.name
                        ?.split(/\s+/)
                        .map((word) => word.charAt(0).toUpperCase())
                        .slice(0, 2)
                        .join("") || "?"}
                    </div>
                  )}
                  {isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>

                {/* Main content */}
                <div className="flex-1 min-w-0 ml-3">
                  {/* Name and time */}
                  <div className="flex flex-col w-full">
                    <div className="flex w-full">
                      <span
                        className={`font-semibold break-words leading-snug ${
                          isActive
                            ? "text-white"
                            : unread
                            ? "text-black"
                            : "text-gray-900"
                        }`}
                        style={{
                          wordBreak: "break-word",
                          overflowWrap: "break-word",
                          maxWidth: "calc(100% - 60px)", // leave space for time
                        }}
                      >
                        {otherUser.name || "Unknown User"}
                      </span>
                      <span
                        className={`ml-auto text-xs text-gray-400 ${
                          isActive ? "text-gray-200" : ""
                        }`}
                      >
                        {lastMessage && shortTime(lastMessage.created_at)}
                      </span>
                    </div>
                    {/* If name is too long, time will wrap below */}
                  </div>
                  {/* Last message and unread badge */}
                  <div className="flex items-center w-full mt-1">
                    <span
                      className={`text-sm truncate flex-1 ${
                        isActive ? "text-gray-200" : "text-gray-600"
                      }`}
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {lastMessage?.attachments &&
                      lastMessage.attachments.length > 0 ? (
                        <span className="flex items-center">
                          <FileIcon className="w-3 h-3 mr-1 flex-shrink-0" />
                          {messagePreview || "Attachment"}
                        </span>
                      ) : (
                        <>
                          {isOwnLastMessage && (
                            <span className="font-semibold">You: </span>
                          )}
                          {messagePreview || (
                            <span className="italic text-gray-400">
                              No messages yet
                            </span>
                          )}
                        </>
                      )}
                    </span>
                    {unread && (
                      <span className="ml-2 w-2 h-2 bg-red-500 rounded-full inline-block"></span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FileIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}
