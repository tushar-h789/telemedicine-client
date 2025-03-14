"use client";

import React from "react";
import CallInterface from "./_components/audio-call";
import profile from "@/public/img/profile-details/profile.png";
import { CallProvider } from "./_components/call-context";

export default function AudioCall() {
  const initialUser = {
    img: profile.src,
    name: "John Doe",
    title: "Medicine Specialist",
  };

  return (
    <CallProvider initialUser={initialUser}>
      <div>
        <CallInterface
          userAvatar={profile.src || ""}
          otherAvatar={profile.src}
          meAvatar={profile.src}
          callType="audio"
        />
      </div>
    </CallProvider>
  );
}
