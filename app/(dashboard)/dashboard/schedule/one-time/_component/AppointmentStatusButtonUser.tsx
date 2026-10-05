import React from "react";
import ModalComponent from "../../_component/modalComponent";
import { AppointmentItem } from "./AppointmentStatusButtonCoach";


interface AppointmentRefundButtonUserProps {
  item: AppointmentItem;
  setOpenApproval: (orderId: string) => void;
  openApproval: string | null;
  refetechMe: () => void;
  refetchUser: () => void;
  refundClaim: (orderId: string) => void;
}

const AppointmentRefundButtonUser: React.FC<AppointmentRefundButtonUserProps> = ({
  item,
  setOpenApproval,
  openApproval,
  refetechMe,
  refetchUser,
  refundClaim,
}) => {
  const dateStr = item?.appointmentDate;
  const timeStr = item?.appointmentTime;

  if (!dateStr || !timeStr) return null;

  const appointmentDateTime = new Date(`${dateStr.split("T")[0]}T${timeStr}`);
  const now = new Date();

  const diffInMs = appointmentDateTime.getTime() - now.getTime();
  const diffInHours = diffInMs / (1000 * 60 * 60);
  const refundAvailable = diffInHours >= 48;

  return (
    <div className="text-center">
      <button
        disabled={!refundAvailable}
        onClick={
          refundAvailable ? () => setOpenApproval(item?.orderId) : undefined
        }
        className={`px-2 py-[6px] w-[160px] border rounded-md ${
          refundAvailable
            ? "bg-[#004d49]/80 hover:bg-[#004d49] cursor-pointer text-white"
            : "bg-red-400 text-white"
        }`}
      >
        {refundAvailable ? "Refund Available" : "Refund Not Available"}
      </button>

      <ModalComponent
        openApproval={openApproval}
        setOpenApproval={setOpenApproval}
        orderId={item?.orderId}
        refetechMe={refetechMe}
        refetch={refetchUser}
        providedApi={refundClaim}
        descript="Remember, If you refund the money your appointment will be cancelled."
      />
    </div>
  );
};

export default AppointmentRefundButtonUser;
