"use client";

import { useState } from "react";
import { IoMdNotifications } from "react-icons/io";
import { Card } from "@/components/ui/card";
import { Clock } from "lucide-react";
import img from "@/public/review.png";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/src/redux/store";
import { markAsRead } from "@/src/redux/features/notification/notificationSlice";
import { patchNotificationAsRead } from "@/src/services/notificationService";

interface Review {
  id: number;
  title: string;
  duration: string;
  rating: string;
  description: string;
  userName: string;
  image: { src: string };
}

export default function NotificationReviews() {
  const dispatch = useDispatch();
  const notifications = useSelector(
    (state: RootState) => state.notification.notifications
  );

  console.log("from notification review", notifications);
  const unreadCount = useSelector(
    (state: RootState) => state.notification.unreadCount
  );
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleNotificationClick = async (notificationId: string) => {
    await patchNotificationAsRead(notificationId);
    dispatch(markAsRead(notificationId));
    setOpen(false);
  };

  const handleReviewClick = (review: Review) => {
    setOpen(false);
    const searchParams = new URLSearchParams({
      title: review.title,
      duration: review.duration,
      rating: review.rating,
      description: review.description,
      userName: review.userName,
      image: review.image.src,
    });
    router.push(`/create-review?${searchParams.toString()}`);
  };

  return (
    <div className="relative">
      <div className="relative cursor-pointer" onClick={() => setOpen(!open)}>
        <IoMdNotifications className="text-[32px] text-[#004D49]" />
        {unreadCount > 0 && (
          <span className="absolute w-[16px] h-[16px] top-0 right-0 text-white text-sm flex items-center justify-center bg-[#ED0000] rounded-full">
            {unreadCount}
          </span>
        )}
      </div>

      {open && (
        <Card className="absolute w-[460px] bg-[#f6f8f8] -translate-x-1/2 left-1/2 top-17 z-50 p-4 gap-4 h-[80vh] overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-4 text-gray-500">No notifications</div>
          ) : (
            notifications.map((n, idx) => {
              const review = n.reviewCardData;
              if (!review) return null; // Only show review notifications

              return (
                <div
                  key={n.id}
                  className={`flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm ${
                    idx !== notifications.length - 1 ? "mb-4" : ""
                  } cursor-pointer transition hover:shadow-md`}
                  onClick={() => handleNotificationClick(n.id)}
                >
                  {/* Review Image */}
                  <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                    {review.image ? (
                      <Image
                        src={review.image}
                        alt={review.title}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <span>No Image</span>
                      </div>
                    )}
                  </div>
                  {/* Review Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-4 mb-1">
                      <span className="flex items-center text-xs text-gray-500">
                        <Clock className="w-4 h-4 mr-1" />
                        {review.duration || "N/A"} Minutes
                      </span>
                      <span className="flex items-center text-xs text-gray-500">
                        <StarIcon color={review.rating ? "#F9C80E" : "#bbb"} />
                        <span className="ml-1">
                          {review.rating
                            ? `${review.rating} Rating`
                            : "No rating yet"}
                        </span>
                      </span>
                    </div>
                    <div className="font-semibold text-lg text-[#222] mb-1">
                      {review.title}
                    </div>
                    <div className="text-sm text-gray-500">
                      {review.description}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </Card>
      )}
    </div>
  );
}

function StarIcon({ color = "#F9C80E" }: { color?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 25"
      fill="none"
    >
      <path
        d="M12.9646 5.09234L14.9066 9.00934C15.0526 9.30434 15.3346 9.50836 15.6616 9.55536L20.1445 10.2033C20.9665 10.3223 21.2945 11.3303 20.6995 11.9083L17.4586 15.0533C17.2216 15.2833 17.1135 15.6143 17.1695 15.9393L17.9105 20.2433C18.0605 21.1163 17.1435 21.7823 16.3575 21.3713L12.4696 19.3364C12.1776 19.1834 11.8295 19.1834 11.5385 19.3364L7.65352 21.3693C6.86652 21.7813 5.94649 21.1143 6.09749 20.2393L6.83858 15.9393C6.89458 15.6143 6.78652 15.2833 6.54952 15.0533L3.30855 11.9083C2.71255 11.3303 3.04048 10.3223 3.86348 10.2033L8.34652 9.55536C8.67252 9.50836 8.95452 9.30434 9.10152 9.00934L11.0435 5.09234C11.4345 4.29734 12.5706 4.29734 12.9646 5.09234Z"
        fill={color}
      />
    </svg>
  );
}
