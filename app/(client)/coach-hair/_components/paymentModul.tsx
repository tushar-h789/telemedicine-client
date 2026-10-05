import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import profile from "@/public/img/profile-details/profile.png";
import Image from "next/image";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  onConfirm,
}: PaymentModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[769px]  bg-white py-20 px-32">
        <DialogHeader className="flex justify-center items-center">
          <div>
            <Image
              src={profile}
              alt="profile"
              className="w-[157px] h-[157px]"
            />
          </div>
          <DialogTitle className="text-[#004D49] text-center text-[32px] font-normal dmSerif">
            Confirm Coach Hiring
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <p className="text-[#58545E] text-center inter font-normal leading-[32px] text-[18px]">
            Proceed with the payment to hire Coach John? This will confirm your
            booking for the &apos;Personal Growth Session&apos; on January 25th
            at 3:00 PM.
          </p>
          <div className="text-center">
            <Button variant="custom" onClick={onConfirm}>
              Confirm Payment
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
