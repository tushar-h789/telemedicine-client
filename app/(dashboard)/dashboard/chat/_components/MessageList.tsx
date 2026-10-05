"use client"

import { useEffect, useRef } from "react"
import { useChat } from "@/src/hooks/useChat"
import { formatDistanceToNow, format, isToday, isYesterday } from "date-fns"
import { Download, Play, Pause, ImageIcon, FileText, Film } from "lucide-react"
import { useState } from "react"
import { useAppSelector } from "../../../../../src/redux/hooks"
import authApi from "@/src/redux/features/auth/authApi";
const safeFormatDistanceToNow = (dateString: string | null | undefined) => {
  if (!dateString) return ""

  try {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return ""
    return formatDistanceToNow(date, { addSuffix: true })
  } catch (error) {
    console.warn("Invalid date:", dateString)
    return ""
  }
}

const getDateLabel = (dateString: string) => {
  try {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return ""

    if (isToday(date)) return "Today"
    if (isYesterday(date)) return "Yesterday"
    return format(date, "MMM dd, yyyy")
  } catch (error) {
    console.warn("Invalid date for label:", dateString)
    return ""
  }
}

const shouldShowDateSeparator = (currentMessage: any, previousMessage: any) => {
  if (!previousMessage || !currentMessage?.created_at || !previousMessage?.created_at) return true

  try {
    const currentDate = new Date(currentMessage.created_at)
    const previousDate = new Date(previousMessage.created_at)

    if (isNaN(currentDate.getTime()) || isNaN(previousDate.getTime())) return true

    return format(currentDate, "yyyy-MM-dd") !== format(previousDate, "yyyy-MM-dd")
  } catch (error) {
    console.warn("Error comparing dates:", error)
    return true
  }
}

function AttachmentRenderer({ attachment }: { attachment: any }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleAudioToggle = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  if (attachment.type.startsWith("image/")) {
    return (
      <div className="max-w-xs">
        <div className="relative rounded-lg overflow-hidden bg-gray-100">
          {!isImageLoaded && !imageError && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-[#004D49] border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {imageError ? (
            <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded-lg">
              <ImageIcon className="w-10 h-10 text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">Unable to load image</p>
              <a
                href={attachment.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#004D49] text-sm mt-1 hover:underline"
              >
                Open in new tab
              </a>
            </div>
          ) : (
            <img
              src={attachment.file_url || "/placeholder.svg"}
              alt={attachment.name}
              className={`rounded-lg max-w-full h-auto cursor-pointer hover:opacity-90 ${!isImageLoaded ? "invisible" : ""}`}
              onClick={() => window.open(attachment.file_url, "_blank")}
              onLoad={() => setIsImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          )}
        </div>
        <p className="text-xs text-gray-500 mt-1">{attachment.name}</p>
      </div>
    )
  }

  if (attachment.type.startsWith("video/")) {
    return (
      <div className="max-w-xs">
        {videoError ? (
          <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded-lg">
            <Film className="w-10 h-10 text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Video format not supported</p>
            <a
              href={attachment.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#004D49] text-sm mt-1 hover:underline"
            >
              Download video
            </a>
          </div>
        ) : (
          <video
            controls
            className="rounded-lg max-w-full h-auto"
            preload="metadata"
            onError={() => setVideoError(true)}
          >
            <source src={attachment.file_url} type={attachment.type} />
            Your browser does not support the video tag.
          </video>
        )}
        <p className="text-xs text-gray-500 mt-1">{attachment.name}</p>
      </div>
    )
  }

  if (attachment.type.startsWith("audio/")) {
    return (
      <div className="flex items-center space-x-3 bg-gray-100 p-3 rounded-lg max-w-xs">
        <button
          onClick={handleAudioToggle}
          className="flex-shrink-0 w-10 h-10 bg-[#004D49] text-white rounded-full flex items-center justify-center hover:bg-[#003d3a] cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{attachment.name}</p>
          <p className="text-xs text-gray-500">{formatFileSize(attachment.size)}</p>
        </div>
        <audio
          ref={audioRef}
          src={attachment.file_url}
          onEnded={() => setIsPlaying(false)}
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
        />
      </div>
    )
  }

  // Default file renderer
  return (
    <div className="flex items-center space-x-3 bg-gray-100 p-3 rounded-lg max-w-xs">
      <div className="flex-shrink-0">
        <FileText className="w-8 h-8 text-gray-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{attachment.name}</p>
        <p className="text-xs text-gray-500">{formatFileSize(attachment.size)}</p>
      </div>
      <a
        href={attachment.file_url}
        download={attachment.name}
        className="flex-shrink-0 p-2 text-[#004D49] hover:text-[#003d3a] cursor-pointer"
      >
        <Download className="w-4 h-4" />
      </a>
    </div>
  )
}

export default function MessageList() {
  const { data: user } = authApi.useMeQuery(null);
  const { messages, activeConversation } = useAppSelector((state) => state.chat)
  const { getTypingUsers } = useChat()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  if (!activeConversation || !user) return null

  const typingUsers = getTypingUsers(activeConversation.id)

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 h-full scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      {messages.length === 0 ? (
        <div className="text-center text-gray-500 mt-8">
          <p>No messages yet. Start the conversation!</p>
        </div>
      ) : (
        messages.map((message, index) => {
          // Skip rendering if message is not a valid object
          if (!message || typeof message !== "object") {
            console.warn("Invalid message object:", message)
            return null
          }

          // For admin users, we need different logic since they're not participants
          const isOwnMessage =
            user?.data?.type === "admin"
              ? false // Admin messages should always appear as if they're viewing others' conversation
              : message.sender?.id === user?.data?.id

          // For admin view, we need to determine which side messages should appear on
          // based on the conversation participants, not the admin
          let shouldAlignRight = false
          if (user?.data?.type === "admin" && activeConversation) {
            // For admin, align messages from the conversation creator to the right
            shouldAlignRight = message.sender?.id === activeConversation.creator_id
          } else {
            // For non-admin users, use normal logic
            shouldAlignRight = isOwnMessage
          }
          const showDateSeparator = shouldShowDateSeparator(message, messages[index - 1])

          return (
            <div key={message.id || index}>
              {showDateSeparator && message.created_at && (
                <div className="flex justify-center my-4">
                  <span className="bg-white text-[#004D49] text-xs px-3 py-1 rounded-full border border-gray-200">
                    {getDateLabel(message.created_at)}
                  </span>
                </div>
              )}

              <div className={`flex ${shouldAlignRight ? "justify-end" : "justify-start"} mb-4`}>
                <div className={`max-w-xs lg:max-w-md ${shouldAlignRight ? "order-2" : "order-1"}`}>
                  {!shouldAlignRight && message.sender && (
                    <div className="flex items-center space-x-2 mb-1">
                      {message.sender.avatar_url ? (
                        <img
                          src={message.sender.avatar_url || "/placeholder.svg"}
                          alt={message.sender.name || "User"}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-6 h-6 bg-[#004D49] rounded-full flex items-center justify-center text-xs text-white font-semibold">
                          {message.sender.name?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                      )}
                      <span className="text-xs text-gray-500">{message.sender.name || "Unknown"}</span>
                    </div>
                  )}

                  {/* Message Text */}
                  {message.message && (
                    <div
                      className={`px-4 py-2 rounded-lg ${
                        shouldAlignRight ? "bg-[#004D49] text-white" : "bg-white text-gray-900 border border-gray-200"
                      } ${message.attachments && message.attachments.length > 0 ? "mb-2" : ""}`}
                    >
                      <div
                        className="text-sm whitespace-pre-wrap"
                        dangerouslySetInnerHTML={{ __html: message.message }}
                      />
                    </div>
                  )}

                  {/* Attachments */}
                  {message.attachments && message.attachments.length > 0 && (
                    <div className="space-y-2 mt-1">
                      {message.attachments.map((attachment, attIndex) => (
                        <AttachmentRenderer key={attIndex} attachment={attachment} />
                      ))}
                    </div>
                  )}

                  <div
                    className={`flex items-center mt-1 space-x-1 ${shouldAlignRight ? "justify-end" : "justify-start"}`}
                  >
                    <span className="text-xs text-gray-500">{safeFormatDistanceToNow(message.created_at)}</span>
                    {shouldAlignRight && user?.data?.type !== "admin" && (
                      <span
                        className={`text-xs ${
                          message.status === "READ"
                            ? "text-[#004D49]"
                            : message.status === "delivered"
                              ? "text-gray-500"
                              : "text-gray-400"
                        }`}
                      >
                        {message.status === "read" ? "✓✓" : message.status === "delivered" ? "✓✓" : "✓"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })
      )}

      {/* Typing Indicator */}
      {typingUsers.length > 0 && (
        <div className="flex justify-start">
          <div className="bg-white rounded-lg px-4 py-2 border border-gray-200">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-[#004D49] rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-[#004D49] rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-2 h-2 bg-[#004D49] rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  )
}
