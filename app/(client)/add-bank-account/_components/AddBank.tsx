'use client'
import authApi from "@/src/redux/features/auth/authApi";
import axios from "axios";
// import { useRouter } from "next/navigation";
import React, { useState } from "react";

interface UserData {
  email: string;
  banking_id:string;
}

export default function AddBank() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // const router = useRouter();

  const { data: user, isLoading: userLoading } = authApi.useMeQuery(null);
  const userData = user?.['data'] as UserData | undefined;

  const handleCreateAccount = async () => {
    if (!userData?.email) {
      setError("User email not found. Please try logging in again.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token"); 

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/refund/create-connect-account-refund`,
        { email: userData.email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const accountId = response.data.id;

      const onboardingResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/refund/create-connect-account/${accountId}`,
        { email: userData.email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      window.location.href = onboardingResponse.data.url;
    } catch (err) {
      setError("Failed to create Stripe account. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (userLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#004D49]"></div>
      </div>
    );
  }

  if(userData?.banking_id){
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="rounded-full text-[#004d49] font-semibold  text-2xl border-[#004D49]">You Have Already Added The Bank Account</div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto p-6 min-h-screen">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-[#004D49] mb-6">Set Up Payments Account</h2>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
            {error}
          </div>
        )}

        <button
          onClick={handleCreateAccount}
          disabled={loading || !userData?.email}
          className={`w-full py-3 px-6 rounded-lg font-medium transition-colors
            ${loading || !userData?.email
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-[#004D49] text-white hover:bg-[#004D49]/90'
            }`}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
              Processing...
            </div>
          ) : (
            "Connect with Stripe"
          )}
        </button>

        <p className="mt-4 text-sm text-gray-600">
          You&apos;ll be redirected to Stripe to complete account setup. This is
          required to receive payments.
        </p>
      </div>
    </div>
  );
}
