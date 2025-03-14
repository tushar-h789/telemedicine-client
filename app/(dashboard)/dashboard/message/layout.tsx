// app/messages/layout.tsx
"use client";

import React from "react";
import profile from "@/public/img/profile-details/profile.png";
import profile2 from "@/public/img/profile-details/frame-5.png";
import profile3 from "@/public/img/profile-details/frame-1.png";
import { UserProvider, useUser } from "./_components/user-context";
import User from "./_components/user";

// Add interface for user type
interface User {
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
  const initialUser = {
    img: profile.src,
    name: "John Doe",
    title: "Medicine Specialist",
  };

  const users: User[] = [
    {
      img: profile.src,
      name: "John Doe",
      time: "12:00",
      title: "Medicine Specialist",
      lastMessage: "This is really amazing game!",
      unread: 2,
      isOnline: true,
    },
    {
      img: profile2.src,
      name: "Alex",
      time: "1:00",
      title: "UI Designer",
      lastMessage: "Would you like to review it?",
      isOnline: true,
    },
    {
      img: profile.src,
      name: "Alina",
      time: "2:00",
      title: "Project Manager",
      lastMessage: "Project status update needed by EOD.",
      unread: 1,
    },
    {
      img: profile3.src,
      name: "Jerry",
      time: "3:00",
      title: "Developer",
      lastMessage: "I fixed the bug in the authentication module.",
    },
    {
      img: profile.src,
      name: "Malina",
      time: "4:00",
      title: "Marketing Specialist",
      lastMessage: "The marketing campaign is ready to launch.",
    },
    {
      img: profile.src,
      name: "John Smith",
      time: "5:00",
      title: "Data Analyst",
      lastMessage: "I've prepared the quarterly data analysis report.",
    },
  ];

  const [isLoading, setIsLoading] = React.useState(true);

  // Simulate loading effect
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <UserProvider initialUser={initialUser}>
      <div className="w-full flex flex-col md:flex-row gap-10 h-[90vh]">
        {/* User List - Full width on mobile, 1/4 on desktop */}
        <div className="w-full md:w-1/4 overflow-y-auto border-r border-[#E0E0E0]">
          <div className="p-4 border-b border-[#E0E0E0]">
            <h2 className="inter font-semibold text-base leading-[26px] text-[#070707]">
              Messages
            </h2>
          </div>
          <ul className="flex flex-col">
            {isLoading ? (
              // Loading skeleton
              Array(4).fill(0).map((_, index) => (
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
            ) : (
              users.map((user, index) => (
                <UserListItem key={index} user={user} />
              ))
            )}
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
  const { selectedUser, setSelectedUser } = useUser();

  return (
    <User
      img={user.img}
      name={user.name}
      time={user.time}
      title={user.title}
      lastMessage={user.lastMessage}
      unread={user.unread}
      isOnline={user.isOnline}
      onClick={() =>
        setSelectedUser({ img: user.img, name: user.name, title: user.title })
      }
      isSelected={selectedUser.name === user.name}
    />
  );
}
