import React from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";


const ModalComponents = ({ open, setOpen, children }) => {
  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen} >
        <DialogHeader>
          <DialogTitle></DialogTitle>
          <DialogDescription>
          </DialogDescription>
        </DialogHeader>
        <DialogContent className="sm:max-w-[425px] bg-white">
            {children}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ModalComponents;
