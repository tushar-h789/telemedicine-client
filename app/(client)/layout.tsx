"use client";
import React, { useEffect, useState } from "react";
import Header from "./_components/header";
import Footer from "./_components/_footer/footer";
import Loading from "../loading";
// import authApi from "@/src/redux/features/auth/authApi";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  // const {data: userData} = authApi.useMeQuery(null)
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  if (isLoggedIn === null) {
    return <Loading />;
  }

  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  );
}
