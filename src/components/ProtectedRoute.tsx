"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const ProtectedRoute = ({
  children,
  allowedRoles = [],
}: ProtectedRouteProps) => {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userType = localStorage.getItem("userType");

    if (!token) {
      router.push("/login");
      return;
    }

    if (
      allowedRoles.length > 0 &&
      userType &&
      !allowedRoles.includes(userType)
    ) {
      router.push("/dashboard");
      return;
    }

    setIsAuthorized(true);
  }, [router, allowedRoles]);

  if (!isAuthorized) {
    return null; // or a loading spinner
  }

  return <>{children}</>;
};

export default ProtectedRoute;
