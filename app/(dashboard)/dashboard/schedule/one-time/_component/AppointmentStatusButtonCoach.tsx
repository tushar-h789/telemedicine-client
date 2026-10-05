import React from "react";
 // Assuming this is another component
import ModalComponent from "../../_component/modalComponent";


export interface AppointmentItem {
  orderId?: string;
  status?: string;
  appointmentDate?: string; // likely an ISO string like "2025-06-01T00:00:00Z"
  appointmentTime?: string; // likely "14:00:00" or "02:00 PM"
}

interface AppointmentStatusButtonProps {
  item:AppointmentItem;
  setOpenApproval: (orderId: string) => void;
  openApproval: string | null;
  refetechMe: () => void;
  refetechCoach: () => void;
  makeComplete: (orderId: string) => void;
}

const AppointmentStatusButton: React.FC<AppointmentStatusButtonProps> = ({
  item,
  setOpenApproval,
  openApproval,
  refetechMe,
  refetechCoach,
  makeComplete,
}) => {
  const status = item?.status?.toLowerCase();
  const dateStr = item?.appointmentDate;
  const timeStr = item?.appointmentTime;

  if (!dateStr || !timeStr) return null;

  // Combine appointment date and time
  const appointmentDateTime = new Date(
    `${dateStr.split("T")[0]}T${timeStr}`
  );
  const now = new Date();

  const isPast = appointmentDateTime < now;

  // Show button if status is confirmed and time is passed
  if (status === "confirmed" && isPast) {
    return (
      <div>
        <button
          className="px-2 py-1 w-[130px] bg-yellow-300 hover:bg-yellow-400 cursor-pointer text-[#003366] border rounded-md border-yellow-300"
          onClick={() => setOpenApproval(item?.orderId)}
        >
          Make Complete
        </button>
        <ModalComponent
          openApproval={openApproval}
          setOpenApproval={setOpenApproval}
          orderId={item?.orderId}
          refetechMe={refetechMe}
          refetch={refetechCoach}
          providedApi={makeComplete}
          descript="This action will mark the user as complete. Please confirm if you wish to proceed."
        />
      </div>
    );
  }

  return (
    <button
      className={`px-2 py-1 w-[130px]   rounded-md ${
        status === "cancelled"
          ? "bg-[#EB3D4D1A] text-[#EB3D4D] "
          : status === "completed"
          ? "bg-[#004d49] text-white "
          : status === "confirmed"
          ? "bg-[#ECF8F0CC] text-[#548885] "
          : "bg-yellow-100 text-yellow-600  border-yellow-300"
      }`}
    >
      {status}
    </button>
  );
};

export default AppointmentStatusButton;
