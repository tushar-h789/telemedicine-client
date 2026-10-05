"use client";

import React, { useEffect } from "react";
import CallInterface from "./_components/audio-call";
import profile from "@/public/img/profile-details/profile.png";
import { useDispatch } from "react-redux";
import { setCallUser } from "@/src/redux/features/call/callSlice";

export default function AudioCall() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setCallUser({
      img: profile.src,
      name: "John Doe",
      title: "Medicine Specialist",
    }));
  }, [dispatch]);

  return (
    <div>
      <CallInterface
        userAvatar={profile.src || ""}
        otherAvatar={profile.src}
        meAvatar={profile.src}
        callType="audio"
      />
    </div>
  );
}
