// app/messages/layout.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import profile from "@/public/img/profile-details/profile.png";
import { UserProvider, useUser } from "./_components/user-context";
import { useGetAllUsersQuery } from "@/src/redux/services/admin/userApi/adminApi";
import { decodeToken } from "@/src/utils/jwtDecode";
import { useCreateConversationMutation } from "@/src/redux/services/message/messageApi";
import SocketService from "@/src/services/socket.service";
import User from "./_components/user";

// Add interface for user type
interface User {
  id: string;
  img: string;
  name: string;
  time: string;
  title: string;
  lastMessage: string;
  unread?: number;
  isOnline?: boolean;
  isLoading?: boolean;
}

export default function MessagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const { data: usersData, isLoading: isUsersLoading } = useGetAllUsersQuery(
    {}
  );
  const userType = localStorage.getItem("userType");
  const token = localStorage.getItem("token");
  const decodedToken = token ? decodeToken(token) : null;
  const currentUserId = decodedToken?.sub; // 'sub' contains the user ID in JWT

  // Transform users data and set initial user
  const users: User[] = React.useMemo(() => {
    if (!usersData) return [];
    return usersData
      .filter((user) => user.id !== currentUserId)
      .map((user) => ({
        id: user.id,
        img: user.profileImage || profile.src,
        name: user.name,
        email: user.email,
        time: "12:00",
        title: userType === "user" ? "Coach" : "User",
        lastMessage: "No messages yet",
        isOnline: false,
      }));
  }, [usersData, userType, currentUserId]);

  // Get initial user from the first user in the list
  const initialUser = useMemo(() => {
    if (users.length > 0) {
      return {
        img: users[0].img,
        name: users[0].name,
        title: users[0].title,
      };
    }
    return {
      img: profile.src,
      name: "John Doe",
      title: "Medicine Specialist",
    };
  }, [users]);

  // Simulate loading effect
  useEffect(() => {
    if (!isUsersLoading) {
      setIsLoading(false);
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [isUsersLoading]);

  return (
    <UserProvider initialUser={{...initialUser, conversationId: undefined}}>
      <div className="w-full flex flex-col md:flex-row gap-10 h-[90vh]">
        {/* User List - Full width on mobile, 1/4 on desktop */}
        <div className="w-full md:w-1/4 overflow-y-auto border-r border-[#E0E0E0]">
          <div className="p-4 border-b border-[#E0E0E0]">
            <h2 className="inter font-semibold text-base leading-[26px] text-[#070707]">
              Messages
            </h2>
          </div>
          <ul className="flex flex-col">
            {isLoading
              ? // Loading skeleton
                Array(4)
                  .fill(0)
                  .map((_, index) => (
                    <div key={index} className="animate-pulse p-4">
                      <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 rounded-full bg-gray-200"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                          <div className="h-3 w-1/2 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                    </div>
                  ))
              : users.map((user, index) => (
                
                  <UserListItem key={index} user={user} />
                ))}
          </ul>
        </div>

        {/* Message Interface - Full width on mobile, 3/4 on desktop */}
        <div className="w-full md:w-3/4 flex flex-col">
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    </UserProvider>
  );
}

// Update component with proper typing
function UserListItem({ user }: { user: User }) {
  const { setSelectedUser } = useUser();
  const [createConversation] = useCreateConversationMutation();
  const socketService = SocketService.getInstance();
  // const [conversationCreated, setConversationCreated] = useState(false);

  const handleUserClick = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const decodedToken = decodeToken(token);
      const currentUserId = decodedToken?.sub;

      if (!currentUserId || !user.id) {
        console.error('Missing user IDs');
        return;
      }

      const result = await createConversation({
        creator_id: currentUserId.toString(),
        participant_id: user.id.toString()
      }).unwrap();

      if (result?.data) {
        setSelectedUser({
          ...user,
          conversationId: result.data.id
        });

        // Join conversation room
        socketService.emit('joinRoom', {
          conversationId: result.data.id,
          userId: currentUserId
        });

        // setConversationCreated(true);
      }
    } catch (error) {
      console.error("Error creating conversation:", error);
    }
  };

  return (
    <User
      id={user.id}
      img={user.img}
      name={user.name}
      time={user.time}
      title={user.title}
      lastMessage={user.lastMessage}
      unread={user.unread}
      isOnline={user.isOnline}
      onClick={handleUserClick}
      isSelected={false}
    />
  );
}
