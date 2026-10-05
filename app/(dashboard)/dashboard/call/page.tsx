"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/src/redux/store";
import AudioCall from "@/app/components/shared/call/audio-call";

export default function CallPage() {
  const router = useRouter();
  const { isCallActive, user: callUser } = useSelector(
    (state: RootState) => state.call
  );

  // Redirect if no active call
  useEffect(() => {
    if (!isCallActive || !callUser) {
      router.back();
    }
  }, [isCallActive, callUser, router]);

  if (!isCallActive || !callUser) {
    return null;
  }

  return (
    <div>
      <AudioCall callType="audio" />
    </div>
  );
}
