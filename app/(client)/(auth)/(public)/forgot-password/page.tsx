"use client";

import { useState } from "react";
import { AiOutlineMail } from "react-icons/ai";


import { useRouter } from "next/navigation";
import authApi from "@/src/redux/features/auth/authApi";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isRedirecting, setIsRedirecting] = useState(false);
  const router = useRouter();

  const [forgot, { isLoading }] = authApi.useForgotMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    try {
      const response = await forgot({ email }).unwrap();
      
      if (response.success) {
        setIsRedirecting(true);
        setSuccessMessage("OTP has been sent to your email");
        localStorage.setItem("resetPasswordEmail", email);
        setTimeout(() => {
          router.push("/reset-password");
        }, 1500);
      } else {
        setError(response.message || "Failed to send OTP");
      }
    } catch (err) {
      setError(err?.data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto sm:px-4">
      <div className="flex flex-col min-h-[90vh] justify-between items-center text-left mt-10">
        <div className="bg-white shadow-md rounded-lg p-8 md:p-8 w-full max-w-md">
          <h2 className="text-[#004D49] text-[32px] dmSerif font-normal leading-[130%] mb-2">
            Forgot Your Password?
          </h2>
          <p className="text-[#58545E] text-base inter font-normal leading-[180%] mb-6">
            Enter your email address and we&apos;ll send you a link to reset your password.
          </p>

          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="bg-green-50 text-green-500 p-3 rounded-lg mb-4">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full">
            <div className="mb-6">
              <label className="block text-gray-600 inter mb-1">Email</label>
              <div
                className={`flex items-center border ${
                  error ? "border-red-500" : "border-gray-300"
                } rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]`}
              >
                <AiOutlineMail className="text-gray-500" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="ml-2 flex-1 bg-transparent outline-none"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setSuccessMessage("");
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !email.trim() || isRedirecting}
              className="w-full bg-[#FFF] inter rounded-lg border border-[#004D49] hover:text-white py-2 hover:bg-[#004D49] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading || isRedirecting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#004D49] mr-2"></div>
                  {isRedirecting ? "Redirecting..." : "Sending..."}
                </>
              ) : (
                "Send OTP"
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/login"
              className="text-[#004D49] hover:underline inter text-sm"
            >
              Back to Login
            </a>
          </div>
        </div>

        <div className="mt-6 md:mt-10 mb-10">
          <p className="text-[#58545E] text-center text-sm md:text-base inter">
            © 2025 ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </div>
  );
}
