"use client";

import { useEffect, useState } from "react";
import dynamic from 'next/dynamic';

// Dynamically import dashboard components
const AdminDashboard = dynamic(() => import("./_components/_dashboard/admin-dashboard"));
const CoachDashboard = dynamic(() => import("./_components/_dashboard/coach-dashboard"));
const UserDashboard = dynamic(() => import("./_components/_dashboard/user-dashboard"));

export default function Dashboard() {
  const [userType, setUserType] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUserType = localStorage.getItem("userType");
    setUserType(storedUserType);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Render dashboard based on user type
  const renderDashboard = () => {
    switch (userType) {
      case "admin":
        return <AdminDashboard />;
      case "coach":
        return <CoachDashboard />;
      case "user":
        return <UserDashboard />;
      default:
        return <div>Access Denied</div>;
    }
  };

  return (
    <div className="w-full">
      {renderDashboard()}
    </div>
  );
}
