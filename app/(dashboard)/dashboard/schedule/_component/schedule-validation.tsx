// utils/getScheduleMeta.ts

interface Schedule {
  appointmentDate?: string;
  appointmentTime?: string;
  status?: string;
}

interface ScheduleMeta {
  isValid: boolean;
  isPast: boolean;
  refundAvailable: boolean;
  diffInHours: number;
  appointmentDateTime: Date | null;
  status: string;
}

export function getScheduleMeta(schedule: Schedule): ScheduleMeta {
  const dateStr = schedule?.appointmentDate;
  const timeStr = schedule?.appointmentTime;
  const status = schedule?.status?.toLowerCase() || "";

  if (!dateStr || !timeStr) {
    return {
      isValid: false,
      isPast: false,
      refundAvailable: false,
      diffInHours: 0,
      appointmentDateTime: null,
      status,
    };
  }

  const appointmentDateTime = new Date(`${dateStr.split("T")[0]}T${timeStr}`);
  const now = new Date();
  const diffInMs = appointmentDateTime.getTime() - now.getTime();
  const diffInHours = diffInMs / (1000 * 60 * 60);

  return {
    isValid: true,
    isPast: appointmentDateTime < now,
    refundAvailable: diffInHours >= 48,
    diffInHours,
    appointmentDateTime,
    status,
  };
}
