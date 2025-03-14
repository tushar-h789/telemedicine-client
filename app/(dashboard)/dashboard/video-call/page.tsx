"use client";

import React from "react";
import CallInterface from "../audio-call/_components/audio-call";
import other from "@/public/img/video-call/other.png";
import me from "@/public/img/video-call/me.png";
import { CallProvider } from "../audio-call/_components/call-context";

export default function VideoCall() {
  const initialUser = {
    img: me.src,
    name: "John Doe",
    title: "Medicine Specialist",
  };

  return (
    <CallProvider initialUser={initialUser}>
      <div>
        <CallInterface
          userAvatar={me.src || ""}
          otherAvatar={other.src || ""}
          meAvatar={me.src || ""}
          callType="video"
        />
      </div>
    </CallProvider>
  );
}
