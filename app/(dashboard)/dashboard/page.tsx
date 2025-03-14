"use client";
import React, { useEffect, useState, Suspense } from "react";
import dynamic from 'next/dynamic';

const CoachDashboard = dynamic(() => import("./_components/_dashboard/coach-dashboard"), {
  ssr: false
});

const AdminDashboard = dynamic(() => import("./_components/_dashboard/admin-dashboard"), {
  ssr: false
});

const UserDashboard = dynamic(() => import("./_components/_dashboard/user-dashboard"), {
  ssr: false
});

type UserRole = "user" | "coach" | "admin";

export default function DashboardHome() {
  const [userRole, setUserRole] = useState<UserRole>("user");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole");
    if (storedRole) {
      setUserRole(storedRole as UserRole);
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        {userRole === "admin" ? (
          <AdminDashboard />
        ) : userRole === "user" ? (
          <UserDashboard />
        ) : (
          <CoachDashboard />
        )}
      </Suspense>
    </div>
  );
}
