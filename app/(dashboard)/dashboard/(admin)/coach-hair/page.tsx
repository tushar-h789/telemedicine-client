"use client";

import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar, CreditCard, Clock, MessageSquare, User } from "lucide-react";
import DashBoardCoachList from "../../_components/_sharedComponent/DashBoardCoachList";

interface CoachHairBooking {
  coachName: string;
  serviceDuration: string;
  dateAndTime: string;
  message: string;
  paymentOptions: string;
  cardNumber: string;
  firstName: string;
  lastName: string;
}

export default function CoachHair() {
  const [bookings, setBookings] = useState<CoachHairBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchBookings = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/v1/coachhair");
        const data = await response.json();
        setBookings(data.coachHairs || []);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Prevent hydration issues by not rendering until client-side
  if (!mounted) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="p-6">
        <DashBoardCoachList title="Coach Hair Bookings" />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <DashBoardCoachList title="Coach Hair Bookings" />
      <div className="rounded-md border mt-4">
        <Table>
          <TableCaption>A list of your coach hair bookings.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Client Name</TableHead>
              <TableHead>Coach Info</TableHead>
              <TableHead>Service Details</TableHead>
              <TableHead>Payment Info</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.length > 0 ? (
              bookings.map((booking, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-500" />
                      {booking.firstName} {booking.lastName}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{booking.coachName}</div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="mr-1 h-4 w-4" />
                        {booking.dateAndTime}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <Clock className="mr-1 h-4 w-4 text-gray-500" />
                        <span className="capitalize">{booking.serviceDuration}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <MessageSquare className="mr-1 h-4 w-4" />
                        {booking.message.length > 30 ? `${booking.message.substring(0, 30)}...` : booking.message}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <CreditCard className="mr-1 h-4 w-4 text-gray-500" />
                        {booking.paymentOptions}
                      </div>
                      <div className="text-sm text-gray-500">
                        **** **** **** {String(booking.cardNumber).slice(-4)}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      Confirmed
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8">
                  No bookings found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}