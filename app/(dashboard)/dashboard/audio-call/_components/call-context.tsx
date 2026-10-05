import React, { createContext, useContext, useState, ReactNode } from "react";

type CallUser = {
  img: string;
  name: string;
  title?: string;
};

interface CallContextType {
  callUser: CallUser;
  setCallUser: (user: CallUser) => void;
  isCallActive: boolean;
  setIsCallActive: (active: boolean) => void;
  callType: "audio" | "video";
  setCallType: (type: "audio" | "video") => void;
}

const CallContext = createContext<CallContextType | undefined>(undefined);

export function CallProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser: CallUser;
}) {
  const [callUser, setCallUser] = useState<CallUser>(initialUser);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callType, setCallType] = useState<"audio" | "video">("audio");

  return (
    <CallContext.Provider
      value={{
        callUser,
        setCallUser,
        isCallActive,
        setIsCallActive,
        callType,
        setCallType,
      }}
    >
      {children}
    </CallContext.Provider>
  );
}

export function useCall() {
  const context = useContext(CallContext);
  if (context === undefined) {
    throw new Error("useCall must be used within a CallProvider");
  }
  return context;
}
