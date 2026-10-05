'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import authApi from '@/src/redux/features/auth/authApi';

export default function OTPVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isResending, setIsResending] = useState(false);
  // Add new state at the top with other states
  const [isRedirecting, setIsRedirecting] = useState(false);
  
  // Move hooks to the top level
  const [verifyEmail] = authApi.useVerifyEmailMutation();
  const [resend] = authApi.useResendMutation();
  const router = useRouter();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  
  useEffect(() => {
    // Get email from localStorage
    const storedEmail = localStorage.getItem('verificationEmail');
    if (storedEmail) {
      setEmail(storedEmail);
      setIsLoading(false);
    } else {
      // If no email found, redirect to signup
      router.push('/sign-up');
    }
  }, [router]);

  if (isLoading) {
    return (
      <div className="max-w-[1200px] mx-auto bg-white rounded-lg shadow-md p-8 my-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#004D49]"></div>
        </div>
      </div>
    );
  }

  // Handle OTP input
  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    const newOtp = [...otp];
    
    pastedData.forEach((value, index) => {
      if (index < 6 && !isNaN(Number(value))) {
        newOtp[index] = value;
      }
    });
    
    setOtp(newOtp);
  };

  // Handle form submission
  // Update handleSubmit function
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setError('');
  
    const otpString = otp.join('');
    
    if (otpString.length !== 6) {
      setError('Please enter all digits');
      setIsVerifying(false);
      return;
    }
  
    try {
      const response = await verifyEmail({
        email,
        token: otpString
      }).unwrap();
      
      if (response?.success) {
        setIsRedirecting(true);
        toast.success('Email verified successfully');
        localStorage.removeItem('verificationEmail');
        
        setTimeout(() => {
          router.push('/login');
        }, 1500);
      } else {
        setError(response.message || 'Verification failed');
        toast.error(response.message || 'Verification failed');
      }
    } catch (err) {
      // Handle error response
      if (err.data && !err.data.success) {
        setError(err.data.message);
        toast.error(err.data.message);
      } else {
        setError('Invalid OTP. Please try again.');
        toast.error('Invalid OTP. Please try again.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

 
  // Update handleResend function
  const handleResend = async () => {
    setIsResending(true);
    setError('');
    
    try {
      const response = await resend({ email }).unwrap();
      
      if (response?.success) {
        // Reset OTP inputs
        setOtp(['', '', '', '', '', '']);
        // Focus first input
        inputRefs.current[0]?.focus();
        // Show success message
        toast.success('New OTP has been sent to your email');
      }
    } catch (err) {
      setError(err?.data?.message || 'Failed to resend OTP');
      toast.error('Failed to resend OTP');
    } finally {
      setIsResending(false);
    }
  };

  // Update the resend button in JSX
  return (
    <div className="max-w-[1200px] mx-auto bg-white rounded-lg shadow-md p-8 my-8">
      <div className="max-w-md mx-auto">
        <h2 className="text-[#004D49] text-2xl font-medium mb-2 text-center">
          Verify Your Email 📧
        </h2>
        <p className="text-[#58545E] text-sm mb-6 text-center">
          We&apos;ve sent a verification code to <span className="font-semibold">{email}</span>.
          <br />Please enter the code below.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-2 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-[#004D49] focus:outline-none transition-colors"
              />
            ))}
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          <button
            type="submit"
            disabled={isVerifying || isRedirecting}
            className="w-full bg-white border border-[#004D49] text-[#004D49] rounded-full py-2 mb-4 hover:bg-[#004D49] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
          >
            {isVerifying || isRedirecting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#004D49]"></div>
                {isRedirecting && "Verifying..."}
              </>
            ) : (
              'Verify OTP'
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Didn&apos;t receive the code?{' '}
            <button 
              className="text-[#004D49] hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleResend}
              disabled={isResending}
            >
              {isResending ? (
                <>
                  <span className="inline-block animate-spin mr-2">⌛</span>
                  Resending...
                </>
              ) : (
                'Resend'
              )}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}