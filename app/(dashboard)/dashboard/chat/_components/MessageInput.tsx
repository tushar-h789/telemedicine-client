"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useChat } from "@/src/hooks/useChat"
import { Paperclip, Mic, MicOff, Send, X, ImageIcon, FileText, Smile, Bold, Italic } from "lucide-react"

// Simple emoji data
const EMOJI_DATA = [
  "😀",
  "😃",
  "😄",
  "😁",
  "😆",
  "😅",
  "😂",
  "🤣",
  "😊",
  "😇",
  "🙂",
  "🙃",
  "😉",
  "😌",
  "😍",
  "🥰",
  "😘",
  "😗",
  "😙",
  "😚",
  "😋",
  "😛",
  "😝",
  "😜",
  "🤪",
  "🤨",
  "🧐",
  "🤓",
  "😎",
  "🤩",
  "🥳",
  "😏",
  "😒",
  "😞",
  "😔",
  "😟",
  "😕",
  "🙁",
  "☹️",
  "😣",
  "😖",
  "😫",
  "😩",
  "🥺",
  "😢",
  "😭",
  "😤",
  "😠",
  "😡",
  "🤬",
  "🤯",
  "😳",
  "🥵",
  "🥶",
  "😱",
  "😨",
  "😰",
  "😥",
  "😓",
  "🤗",
  "🤔",
  "🤭",
  "🤫",
  "🤥",
  "😶",
  "😐",
  "😑",
  "😬",
  "🙄",
  "😯",
  "😦",
  "😧",
  "😮",
  "😲",
  "🥱",
  "😴",
  "🤤",
  "😪",
  "😵",
  "🤐",
  "🥴",
  "🤢",
  "🤮",
  "🤧",
  "😷",
  "🤒",
  "🤕",
  "🤑",
  "🤠",
  "😈",
  "👍",
  "👎",
  "👌",
  "✌️",
  "🤞",
  "🤟",
  "🤘",
  "🤙",
  "👈",
  "👉",
  "👆",
  "🖕",
  "👇",
  "☝️",
  "👋",
  "🤚",
  "🖐️",
  "✋",
  "🖖",
  "👏",
  "🙌",
  "🤲",
  "🤝",
  "🙏",
  "✍️",
  "💪",
  "🦾",
  "🦿",
  "🦵",
  "🦶",
  "❤️",
  "🧡",
  "💛",
  "💚",
  "💙",
  "💜",
  "🖤",
  "🤍",
  "🤎",
  "💔",
  "❣️",
  "💕",
  "💞",
  "💓",
  "💗",
  "💖",
  "💘",
  "💝",
  "💟",
]

// Interface for formatting state
interface FormattingState {
  bold: boolean
  italic: boolean
}

export default function MessageInput() {
  const [message, setMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [attachments, setAttachments] = useState<File[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [recordingTime, setRecordingTime] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [formatting, setFormatting] = useState<FormattingState>({ bold: false, italic: false })

  const { sendChatMessage, sendMessageWithAttachments, startTyping, stopTyping } = useChat()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const textAreaRef = useRef<HTMLTextAreaElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const recordingIntervalRef = useRef<NodeJS.Timeout>()
  const typingTimeoutRef = useRef<NodeJS.Timeout>()
  const emojiPickerRef = useRef<HTMLDivElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!message.trim() && attachments.length === 0 && !audioBlob){
      return;
    } 
    if (isLoading) return
    
    setIsLoading(true)
    
    try {
      if (attachments.length > 0 || audioBlob) {
        const filesToSend = [...attachments]
        
        // Add voice recording as a file if exists
        if (audioBlob) {
          const voiceFile = new File([audioBlob], `voice-${Date.now()}.webm`, {
            type: "audio/webm",
          })
          filesToSend.push(voiceFile)
        }
        
        await sendMessageWithAttachments(message.trim(), filesToSend)
      } else {
        await sendChatMessage(message.trim())
      }

      // Reset form
      setMessage("")
      setAttachments([])
      setAudioBlob(null)
      setRecordingTime(0)
      setFormatting({ bold: false, italic: false })
      handleStopTyping()

      // Reset textarea height
      if (textAreaRef.current) {
        textAreaRef.current.style.height = "auto"
      }
    } catch (error) {
      console.error("Failed to send message:", error)
      alert("Failed to send message. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value)

    // Auto-resize textarea
    if (textAreaRef.current) {
      textAreaRef.current.style.height = "auto"
      textAreaRef.current.style.height = Math.min(textAreaRef.current.scrollHeight, 120) + "px"
    }

    if (!isTyping) {
      setIsTyping(true)
      startTyping()
    }

    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    // Set new timeout to stop typing
    typingTimeoutRef.current = setTimeout(() => {
      handleStopTyping()
    }, 1000)
  }

  const handleStopTyping = () => {
    if (isTyping) {
      setIsTyping(false)
      stopTyping()
    }
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as any)
    }

    // Handle keyboard shortcuts for formatting
    if (e.ctrlKey || e.metaKey) {
      if (e.key === "b") {
        e.preventDefault()
        formatText("bold")
      } else if (e.key === "i") {
        e.preventDefault()
        formatText("italic")
      }
    }
  }

  const formatText = (type: "bold" | "italic") => {
    if (!textAreaRef.current) return

    const textarea = textAreaRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = message.substring(start, end)

    let prefix: string, suffix: string
    if (type === "bold") {
      prefix = "**"
      suffix = "**"
      setFormatting((prev) => ({ ...prev, bold: !prev.bold }))
    } else {
      prefix = "*"
      suffix = "*"
      setFormatting((prev) => ({ ...prev, italic: !prev.italic }))
    }

    // If text is selected, wrap it with formatting
    if (selectedText) {
      const newMessage = message.substring(0, start) + prefix + selectedText + suffix + message.substring(end)
      setMessage(newMessage)

      // Set cursor position after the formatted text
      setTimeout(() => {
        textarea.focus()
        textarea.setSelectionRange(
          start + prefix.length + selectedText.length + suffix.length,
          start + prefix.length + selectedText.length + suffix.length,
        )
      }, 0)
    } else {
      // If no text is selected, insert formatting markers and place cursor between them
      const newMessage = message.substring(0, start) + prefix + suffix + message.substring(end)
      setMessage(newMessage)

      // Set cursor position between the markers
      setTimeout(() => {
        textarea.focus()
        textarea.setSelectionRange(start + prefix.length, start + prefix.length)
      }, 0)
    }
  }

  // Convert markdown-style formatting to HTML for display
  const convertToHtml = (text: string): string => {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>") // Bold
      .replace(/\*(.*?)\*/g, "<i>$1</i>") // Italic
      .replace(/\n/g, "<br>") // Line breaks
  }

  const insertEmoji = (emoji: string) => {
    if (!textAreaRef.current) return

    const textarea = textAreaRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd

    const newMessage = message.substring(0, start) + emoji + message.substring(end)
    setMessage(newMessage)

    // Set cursor position after emoji
    setTimeout(() => {
      const newCursorPos = start + emoji.length
      textarea.setSelectionRange(newCursorPos, newCursorPos)
      textarea.focus()
    }, 0)

    setShowEmojiPicker(false)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachments((prev) => [...prev, ...files])

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index))
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder

      const chunks: Blob[] = []
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" })
        setAudioBlob(blob)
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)

      // Start recording timer
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } catch (error) {
      console.error("Failed to start recording:", error)
      alert("Failed to access microphone. Please check permissions.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)

      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }
    }
  }

  const cancelRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setAudioBlob(null)
      setRecordingTime(0)

      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }
    }
  }

  const removeVoiceRecording = () => {
    setAudioBlob(null)
    setRecordingTime(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) {
      return <ImageIcon className="w-4 h-4" />
    }
    return <FileText className="w-4 h-4" />
  }

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }
    }
  }, [])

  return (
    <div className="p-4 space-y-3 relative">
      {/* Attachments Preview */}
      {(attachments.length > 0 || audioBlob) && (
        <div className="flex flex-wrap gap-2 p-2 bg-[#f6f8f8] rounded-lg">
          {attachments.map((file, index) => (
            <div key={index} className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border">
              {getFileIcon(file)}
              <span className="text-sm truncate max-w-32">{file.name}</span>
              <button
                onClick={() => removeAttachment(index)}
                className="text-red-500 hover:text-red-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}

          {audioBlob && (
            <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border">
              <Mic className="w-4 h-4 text-[#004D49]" />
              <span className="text-sm">Voice message ({formatTime(recordingTime)})</span>
              <button onClick={removeVoiceRecording} className="text-red-500 hover:text-red-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Recording Indicator */}
      {isRecording && (
        <div className="flex items-center justify-center space-x-3 p-3 bg-red-50 rounded-lg border border-red-200">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-red-700 font-medium">Recording... {formatTime(recordingTime)}</span>
          <Button
            onClick={cancelRecording}
            variant="outline"
            size="sm"
            className="text-red-600 border-red-300 cursor-pointer"
          >
            Cancel
          </Button>
          <Button onClick={stopRecording} size="sm" className="bg-red-500 hover:bg-red-600 cursor-pointer">
            Stop
          </Button>
        </div>
      )}

      {/* Emoji Picker */}
      {showEmojiPicker && (
        <div
          ref={emojiPickerRef}
          className="absolute bottom-full left-4 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-50 w-80 max-h-48 overflow-y-auto"
        >
          <div className="grid grid-cols-8 md:grid-cols-10 gap-1">
            {EMOJI_DATA.map((emoji, index) => (
              <button
                key={index}
                onClick={() => insertEmoji(emoji)}
                className="p-2 hover:bg-gray-100 rounded text-lg transition-colors cursor-pointer"
                type="button"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <form onSubmit={handleSubmit} className="space-y-2">
        {/* Formatting Toolbar */}
        <div className="flex items-center space-x-2 px-3 py-2 bg-[#f6f8f8] rounded-t-lg border-b">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => formatText("bold")}
            className={`p-1 h-8 w-8 ${formatting.bold ? "bg-[#004D49] text-white" : "text-gray-600 hover:text-[#004D49]"} cursor-pointer`}
            disabled={isRecording || isLoading}
            title="Bold (Ctrl+B)"
          >
            <Bold className="w-4 h-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => formatText("italic")}
            className={`p-1 h-8 w-8 ${formatting.italic ? "bg-[#004D49] text-white" : "text-gray-600 hover:text-[#004D49]"} cursor-pointer`}
            disabled={isRecording || isLoading}
            title="Italic (Ctrl+I)"
          >
            <Italic className="w-4 h-4" />
          </Button>

          <div className="w-px h-6 bg-gray-300 mx-2"></div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-1 h-8 w-8 text-gray-600 hover:text-[#004D49] cursor-pointer"
            disabled={isRecording || isLoading}
            title="Add emoji"
          >
            <Smile className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex space-x-2">
          <div className="flex-1 flex items-end space-x-2">
            <div className="flex-1 relative">
              <textarea
                ref={textAreaRef}
                value={message}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Type a message... Use **bold** or *italic* for formatting"
                className="w-full min-h-[40px] max-h-[120px] px-3 py-2 border-0 outline-none resize-none bg-white rounded-lg focus:ring-2 focus:ring-[#004D49] transition-all"
                onBlur={handleStopTyping}
                disabled={isRecording || isLoading}
                rows={1}
                style={{
                  scrollbarWidth: "thin",
                  scrollbarColor: "#004D49 #f6f8f8",
                }}
              />

              {/* Preview of formatted text */}
              {message && (
                <div className="absolute top-full left-0 right-0 mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-sm text-gray-600">
                  <span className="text-xs text-gray-400 block mb-1">Preview:</span>
                  <div dangerouslySetInnerHTML={{ __html: convertToHtml(message) }} />
                </div>
              )}
            </div>

            {/* File Attachment Button */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={isRecording || isLoading}
              className="border-[#004D49] text-[#004D49] hover:bg-[#004D49] hover:text-white h-10 w-10 p-0 cursor-pointer"
              title="Attach file"
            >
              <Paperclip className="w-4 h-4" />
            </Button>

            {/* Voice Recording Button */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={isRecording ? stopRecording : startRecording}
              className={`h-10 w-10 p-0 cursor-pointer ${
                isRecording
                  ? "bg-red-100 border-red-300 text-red-600"
                  : "border-[#004D49] text-[#004D49] hover:bg-[#004D49] hover:text-white"
              }`}
              disabled={isLoading}
              title={isRecording ? "Stop recording" : "Start voice recording"}
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </Button>
          </div>

          <Button
            type="submit"
            disabled={(!message.trim() && attachments.length === 0 && !audioBlob) || isLoading}
            className="bg-[#004D49] hover:bg-[#003d3a] text-white h-10 w-10 p-0 cursor-pointer"
            title="Send message"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
      </form>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileSelect}
        className="hidden"
        accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
      />
    </div>
  )
}
