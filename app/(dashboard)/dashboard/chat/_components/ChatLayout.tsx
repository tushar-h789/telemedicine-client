"use client"

import { useState, useEffect } from "react"
import ConversationList from "./ConversationList"
import ChatWindow from "./ChatWindow"
import UserProfile from "./UserProfile"
import { Menu } from "lucide-react"
import { useAppSelector } from "../../../../../src/redux/hooks"
import authApi from "@/src/redux/features/auth/authApi";
export default function ChatLayout() {
  const { data: user } = authApi.useMeQuery(null);
  const { activeConversation } = useAppSelector((state) => state.chat)
  const [showProfile, setShowProfile] = useState(false)
  const [showSidebar, setShowSidebar] = useState(true)

  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setShowSidebar(!activeConversation)
      } else {
        setShowSidebar(true)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [activeConversation])

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar)
  }

  return (
    <div className="flex h-screen bg-[#f6f8f8]">
      {/* Sidebar */}
      <div
        className={`${showSidebar ? "flex" : "hidden"} md:flex w-full md:w-80 bg-white border-r border-gray-200 flex-col z-10`}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-[#004D49]">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#004D49] font-semibold">
                {user?.data?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="font-semibold text-white">{user?.data?.name}</h2>
                <p className="text-sm text-gray-200 capitalize">{user?.data?.type}</p>
              </div>
            </div>
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="p-2 hover:bg-[#003d3a] rounded-lg text-white cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-hidden bg-white">
          <ConversationList
            onSelectConversation={() => {
              if (window.innerWidth < 768) {
                setShowSidebar(false)
              }
            }}
          />
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeConversation ? (
          <>
            {!showSidebar && (
              <button
                onClick={toggleSidebar}
                className="md:hidden absolute top-4 left-4 z-20 p-2 bg-[#004D49] text-white rounded-full shadow-md"
              >
                <Menu size={20} />
              </button>
            )}
            <ChatWindow />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-[#f6f8f8]">
            <div className="text-center">
              <div className="w-24 h-24 bg-[#004D49] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-500">Choose a conversation from the sidebar to start chatting</p>
            </div>
          </div>
        )}
      </div>

      {/* Profile Panel */}
      {showProfile && (
        <div className="w-80 bg-white border-l border-gray-200 absolute right-0 top-0 bottom-0 z-20 md:relative">
          <UserProfile onClose={() => setShowProfile(false)} />
        </div>
      )}
    </div>
  )
}
