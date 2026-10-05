"use client";

import React, { useEffect, useState } from 'react';
import LandingPage from '../(public)/_landing_page/landingPage';
import Home from './_components/_home/page';
import Loading from '../loading';

export default function ClientHome() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null); // initially unknown

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token); // safely check token only in the browser
  }, []);

  if (isLoggedIn === null) {
    return <Loading />;
  }


  return (
    <div>
      {isLoggedIn ? <Home /> : <LandingPage />}
    </div>
  );
}
