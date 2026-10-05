import React from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import adminCoachApi from "@/src/redux/features/admin-api/adminCoachApi";
import { toast } from "sonner";

const CoachApproveModal = ({dialogState,setDialogState,coach,refetch}) => {

      const [coachApprove] = adminCoachApi.useCoachApproveMutation();
      const [coachReject] = adminCoachApi.useCoachRejectMutation()
    
      const  handleCancel =  async (id: string) => {

        try{
         const response = await coachReject(id).unwrap()

          if(response?.success){
            toast.message(response?.message)
            await refetch()
          }else{
            toast.error("User Reject Fail");
          }
        } catch(err){
          console.error("Error",err)
          toast.error("Something went wrong");
        } finally {
          setDialogState({ type: null, id: null });
        }

      };



      const handleApprove = async (id: string) => {
        try {
          const response = await coachApprove(id).unwrap();
    
          if (response?.success) {
            toast.message(response?.message);
            await refetch();
          } else {
            toast.error("User Approved Fail");
          }
        } catch (err) {
          console.error("Error:", err);
          toast.error("Something went wrong");
        } finally {
          setDialogState({ type: null, id: null });
        }
      };

  return (
    <div>
      <Dialog
        open={dialogState.id === coach?.id}
        onOpenChange={(open) => {
          if (!open) setDialogState({ type: null, id: null });
        }}
      >
        <DialogContent
          className="bg-white border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription className="text-2xl">
              {dialogState.type === "cancel" ? (
                <span>
                  <span>Do you really want to cancel this user?</span>
                  <Input
                    type="text"
                    placeholder="write a valid reason"
                    className="border mt-3"
                  />
                </span>
              ) : (
                "You want to approve this user?"
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-end">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setDialogState({ type: null, id: null });
              }}
              className="cursor-pointer justify-end px-4 py-1 rounded-lg bg-gray-300 text-medium text-black"
            >
              Close
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (dialogState.type === "cancel") {
                  // setRejection(true);
                  handleCancel(coach?.id);
                } else {
                  handleApprove(coach?.id);
                }
              }}
              className={`cursor-pointer justify-end px-4 py-1 rounded-lg ${
                dialogState.type === "cancel"
                  ? "bg-[#EB3D4D]/80 hover:bg-[#EB3D4D]"
                  : "bg-[#004D49]/80 hover:bg-[#004D49]"
              } text-medium text-white`}
            >
              Yes
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CoachApproveModal;
