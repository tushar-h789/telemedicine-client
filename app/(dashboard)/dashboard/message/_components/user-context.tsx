// _components/user-context.tsx
"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type User = {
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
  const [selectedUser, setSelectedUser] = useState<User>(initialUser);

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