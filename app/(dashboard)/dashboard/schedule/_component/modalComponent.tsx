
import React from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const ModalComponent = ({openApproval,setOpenApproval,refetechMe,orderId,refetch,descript,providedApi}) => {
 
 

  const handleComplete = async (orderId) => {
    try {
      const response = await providedApi(orderId).unwrap();
      console.log(response, "response");
      if (response?.success) {
        toast.success(response?.message);
        await refetechMe();
      }
    } catch (error) {
      console.error("Error approving order:", error);
      toast.error(error?.data?.message || "Failed to approve");
    } finally {
      await refetch();
      setOpenApproval(null);
    }
  };

  return (
    <div>
      <Dialog
        open={openApproval === orderId}
        onOpenChange={(open) => {
          if (!open) setOpenApproval(null);
        }}
      >
        <DialogContent className="bg-white border-0">
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription className="text-2xl">
              {descript}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-end">
            <button
              onClick={() => setOpenApproval(null)}
              className="cursor-pointer justify-end px-4 py-1 rounded-lg bg-red-400 hover:bg-red-600 text-medium text-white"
            >
              No
            </button>
            <button
              onClick={() => handleComplete(orderId)}
              className="cursor-pointer justify-end px-4 py-1 rounded-lg bg-[#004D49]/80  hover:bg-[#004D49] text-medium text-white"
            >
              Yes
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ModalComponent;
