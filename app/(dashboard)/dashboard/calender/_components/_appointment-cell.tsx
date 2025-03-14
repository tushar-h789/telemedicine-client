"use client";

import React from "react";
import { format } from "date-fns";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Appointment } from "./_appointment-calendar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AppointmentCellProps {
  date: Date;
  appointments: Appointment[];
  onAppointmentClick?: (appointment: Appointment) => void;
}

const AppointmentCell: React.FC<AppointmentCellProps> = ({
  date,
  appointments,
  onAppointmentClick,
}) => {
  console.log("appointments", appointments);
  return (
    <div className="border border-solid border-[#DCE4E8]  p-1 min-h-[100px] relative">
      <div className="text-sm text-muted-foreground text-end">
        {format(
          new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1),
          "d"
        )}
        {
          // Filter appointments to show only those matching the current date
          appointments
            .filter(
              (appointment) =>
                format(appointment.date, "yyyy-MM-dd") ===
                format(date, "yyyy-MM-dd")
            )
            .map((appointment) => (
              <div key={appointment.id}>{appointment.name}</div>
            ))
        }
      </div>
      <div className="mt-1 ">
        {appointments
          .filter(
            (appointment) =>
              format(appointment.date, "yyyy-MM-dd") ===
              format(date, "yyyy-MM-dd")
          )
          .map((appointment) => (
            <TooltipProvider key={appointment.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    className="flex items-center cursor-pointer hover:bg-muted rounded-md p-1"
                    onClick={() => onAppointmentClick?.(appointment)}
                  >
                    <Avatar className="h-6 w-6 mr-2">
                      <AvatarFallback>
                        {appointment.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs truncate">{appointment.name}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="bg-white z-50">
                  <p>{appointment.name}</p>
                  <p>{appointment.time}</p>
                  <p>ID: {appointment.id}</p>
                </TooltipContent>
              </Tooltip>
              <div className="p-2 border border-gray-200 rounded-md">
                <p className="font-semibold">{appointment.name}</p>
                <p>{appointment.time}</p>
                <p>ID: {appointment.id}</p>
              </div>
            </TooltipProvider>
          ))}
      </div>
    </div>
  );
};

export default AppointmentCell;
