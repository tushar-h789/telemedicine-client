'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Otp() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  
  // Handle OTP input change
  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;
    
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    
    // Focus next input
    if (element.value && index < 5) {
      const nextInput = element.parentElement?.nextElementSibling?.querySelector('input');
      if (nextInput) nextInput.focus();
    }
  };

  // Handle backspace
  const handleBackspace = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = e.currentTarget.parentElement?.previousElementSibling?.querySelector('input');
      if (prevInput) {
        prevInput.focus();
        setOtp([...otp.map((d, idx) => (idx === index - 1 ? '' : d))]);
      }
    }
  };

  // Handle OTP verification
  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter complete OTP');
      return;
    }

    setIsVerifying(true);
    try {
      const response = await fetch('http://localhost:8000/api/v1/users/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          otp: otpString,
        }),
      });

      console.log("response", response);
      

      if (!response.ok) {
        throw new Error('Invalid OTP');
      }

      // If verification successful, redirect to login or dashboard
      router.push('/login');
    } catch (err) {
      setError('Invalid OTP. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="max-w-[600px] mx-auto bg-white rounded-lg shadow-md p-8 my-8">
      <h2 className="text-[#004D49] text-2xl font-medium mb-2">
        Verify Your Email
      </h2>
      <p className="text-[#58545E] text-sm mb-6">
        Please enter the 6-digit code sent to {email}
      </p>

      <div className="flex justify-center gap-2 mb-6">
        {otp.map((digit, index) => (
          <div key={index} className="w-12 h-12">
            <input
              type="text"
              maxLength={1}
              className="w-full h-full text-center text-xl border rounded-md focus:border-[#004D49] focus:outline-none"
              value={digit}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleBackspace(e, index)}
            />
          </div>
        ))}
      </div>

      {error && (
        <p className="text-red-500 text-sm text-center mb-4">{error}</p>
      )}

      <button
        onClick={handleVerify}
        disabled={isVerifying}
        className="w-full bg-[#004D49] text-white rounded-full py-2 mb-4 hover:bg-[#003d3a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isVerifying ? 'Verifying...' : 'Verify OTP'}
      </button>

      <p className="text-center text-sm text-gray-600">
        Didn't receive the code?{' '}
        <button 
          className="text-[#004D49] hover:underline"
          onClick={() => {
            // Add resend OTP logic here
            console.log('Resend OTP');
          }}
        >
          Resend
        </button>
      </p>
    </div>
  );
}
