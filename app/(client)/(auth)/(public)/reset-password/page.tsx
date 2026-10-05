"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from 'react-hot-toast';
import { AiOutlineLock } from "react-icons/ai";
import authApi from "@/src/redux/features/auth/authApi";

export default function ResetPassword() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const [verifyOTPAndResetPassword] = authApi.useVerifyOTPAndResetPasswordMutation();

  useEffect(() => {
    const storedEmail = localStorage.getItem("resetPasswordEmail");
    if (!storedEmail) {
      router.push("/forgot-password");
    } else {
      setEmail(storedEmail);
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!token || !password || !confirmPassword) {
      setError("All fields are required");
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const response = await verifyOTPAndResetPassword({
        email: email,
        token: token,
        password: password
      }).unwrap();

      if (response.success) {
        toast.success("Password reset successful!");
        localStorage.removeItem("resetPasswordEmail");
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      }
    } catch (err) {
      setError(err?.data?.message || "Failed to reset password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto sm:px-4">
      <div className="flex flex-col min-h-[90vh] justify-between items-center text-left mt-10">
        <div className="bg-white shadow-md rounded-lg p-8 md:p-8 w-full max-w-md">
          <h2 className="text-[#004D49] text-[32px] dmSerif font-normal leading-[130%] mb-2">
            Reset Password
          </h2>
          <p className="text-[#58545E] text-base inter font-normal leading-[180%] mb-6">
            Enter the token sent to your email and your new password
          </p>

          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full">
            <div className="mb-6">
              <label className="block text-gray-600 inter mb-1">token</label>
              <input
                type="text"
                placeholder="Enter token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-[rgba(230,237,237,0.5)]"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-600 inter mb-1">New Password</label>
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                <AiOutlineLock className="text-gray-500" />
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="ml-2 flex-1 bg-transparent outline-none"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-600 inter mb-1">Confirm Password</label>
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                <AiOutlineLock className="text-gray-500" />
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="ml-2 flex-1 bg-transparent outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FFF] inter rounded-lg border border-[#004D49] hover:text-white py-2 hover:bg-[#004D49] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#004D49] mr-2"></div>
                  Resetting...
                </>
              ) : (
                "Reset Password"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}