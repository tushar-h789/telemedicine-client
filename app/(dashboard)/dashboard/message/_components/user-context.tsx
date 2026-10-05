"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

type User = {
  conversationId: string;
  img: string;
  name: string;
  title: string;
  time?: string;
  lastMessage?: string;
};

interface UserContextType {
  selectedUser: User;
  setSelectedUser: (user: User) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children, initialUser }: { children: ReactNode; initialUser: User }) {
  // Initialize with the first user from the list if available
  const [selectedUser, setSelectedUser] = useState<User>(initialUser);
  
  // Add a useEffect to handle initial selection
  useEffect(() => {
    if (initialUser) {
      setSelectedUser(initialUser);
    }
  }, [initialUser]);

  return (
    <UserContext.Provider value={{ selectedUser, setSelectedUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}