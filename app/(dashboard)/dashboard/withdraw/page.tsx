"use client";

import authApi from "@/src/redux/features/auth/authApi";
import userRefundApi from "@/src/redux/features/user-refund-api/userRefundApi";
import { useRouter } from "next/navigation";

import React, { useEffect, useState } from "react";

export default function Withdraw() {
  const [amount, setAmount] = useState<number>(0);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const router = useRouter();
  const { data: userData } = authApi.useMeQuery(null);
  const [withdraw, { isLoading }] = userRefundApi.useRefundWithdrawMutation();

  useEffect(() => {
    if(userData){
      if(userData?.data?.banking_id === null){
         router.push("/add-bank-account")
      }
    }
  }, [userData,router]);

  const handleWithdraw = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    if (!userData?.data?.banking_id || !amount) {
      setSubmitError("Bank ID or amount is missing.");
      return;
    }

    try {
      const response = await withdraw({
        banking_id: userData?.data?.banking_id,
        formData: JSON.stringify({ amount }),
      }).unwrap();

      if (!response?.success) {
        const messageObj = response?.message;
        if (typeof messageObj === "object" && messageObj?.message) {
          setSubmitError(messageObj.message);
        } else if (typeof messageObj === "string") {
          setSubmitError(messageObj);
        } else {
          setSubmitError("Withdrawal failed. Please try again.");
        }
      }
    } catch (err) {
      const msg = err?.data?.message;
      if (typeof msg === "object" && msg?.message) {
        setSubmitError(msg.message);
      } else if (typeof msg === "string") {
        setSubmitError(msg);
      } else {
        setSubmitError("Something went wrong.");
      }
    }
  };

  return (
    <div className=" flex items-center justify-center ">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#004d49] uppercase tracking-wide">
            Withdraw Funds
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Transfer money from your wallet to your bank account
          </p>
        </div>

        <div className="bg-gray-100 p-4 rounded-md flex flex-col sm:flex-row sm:justify-between gap-3">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-[#004d49]">Bank ID:</span>{" "}
            {userData?.data?.banking_id || "--"}
          </p>
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-[#004d49]">Balance:</span> $
            {userData?.data?.totalbalance || "0.00"}
          </p>
        </div>

        <form onSubmit={handleWithdraw} className="space-y-4">
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004d49] transition [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />

          {submitError && (
            <p className="text-sm text-red-500 text-center">{submitError}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-lg text-white font-semibold transition duration-300 ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-[#004d49] to-[#00796b] hover:from-[#003d39] hover:to-[#005f50]"
            }`}
          >
            {isLoading ? "Processing..." : "Withdraw"}
          </button>
        </form>
      </div>
    </div>
  );
}
