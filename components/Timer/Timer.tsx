"use client";

import React, { useEffect, useState } from "react";

import { useAppointmentSlotCheckMutation } from "@/src/redux/features/appointment/appointment";

const COUNTDOWN_DURATION = 10 * 60;
const STORAGE_KEY = "payment_timer_start";

const Timer = ({
  appointmentId,
  slotId,
}: {
  appointmentId: string;
  slotId: string;
}) => {
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_DURATION);
  const [expired, setExpired] = useState(false);
  const [appointmentSlotCheck] = useAppointmentSlotCheckMutation();

  useEffect(() => {
    let startTimestamp = localStorage.getItem(STORAGE_KEY);

    if (!startTimestamp) {
      const now = Date.now();
      localStorage.setItem(STORAGE_KEY, now.toString());
      startTimestamp = now.toString();
    }

    const startTime = parseInt(startTimestamp, 10);

    const updateTime = async () => {
      const now = Date.now();
      const elapsed = Math.floor((now - startTime) / 1000);
      const remaining = COUNTDOWN_DURATION - elapsed;

      if (remaining <= 0) {
        setTimeLeft(0);

        if (!expired) {
          setExpired(true);
          localStorage.removeItem(STORAGE_KEY); 

          try {
            await appointmentSlotCheck({
              appointmentId,
              slotId,
            });

            

          } catch (error) {
            console.error("API Error:");
            if (error?.response) {
              console.error("Status:", error?.response?.status);
              console.error("Data:", error?.response?.data);
            } else {
              console.error("Message:", error?.message);
            }
          }
        }
      } else {
        setTimeLeft(remaining);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [expired, appointmentId, slotId, appointmentSlotCheck]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const sec = (seconds % 60).toString().padStart(2, "0");
    return `00:${min}:${sec}`;
  };

  return (
    <div className="mb-4">
      <p className="text-center text-sm text-gray-500 mb-2">
        Payment will expire in
      </p>
      <div className="flex items-center justify-center">
        <p className="bg-[#004d49] text-white px-2 py-1 rounded-md">
          {formatTime(timeLeft)}
        </p>
      </div>
    </div>
  );
};

export default Timer;
