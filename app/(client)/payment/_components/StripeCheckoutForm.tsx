"use client";

import React, { useState } from "react";
import {
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { CreditCard, Lock, User, CheckCircle } from "lucide-react";
import {
  useAppointmentPayMutation,
  useSubsriptionPaymentMutation,
} from "@/src/redux/features/appointment/appointment";
import { useRouter } from "next/navigation";

import authApi from "@/src/redux/features/auth/authApi";


//here slotId has removed because it is not used so ignore type error
const StripeCheckoutForm = ({ appointmentId, price, type}) => {
  const [payment] = useAppointmentPayMutation();
  const [subscriptionPayment] = useSubsriptionPaymentMutation();
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();

  const [isProcessing, setIsProcessing] = useState(false);
  const [cardHolderName, setCardHolderName] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { refetch } = authApi.useGetUserHiredCoachesQuery(undefined);

  const inputStyle = {
    base: {
      fontSize: "16px",
      color: "#424770",
      "::placeholder": {
        color: "#aab7c4",
      },
    },
    invalid: {
      color: "#9e2146",
    },
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsProcessing(true);
    setErrorMessage("");

    if (!stripe || !elements) {
      setErrorMessage("Stripe not initialized");
      setIsProcessing(false);
      return;
    }

    try {
      // 1. Create payment intent via backend

      const payload = {
        amount: price,
        currency: "usd",
        appointmentId,
      };
      let res;
      if (type === "subscription") {
        res = await subscriptionPayment(payload).unwrap();
      } else {
        res = await payment(payload).unwrap();
      }

      if (!res.clientSecret) {
        throw new Error("No client secret received from server");
      }

      // 2. Confirm the card payment
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        res.clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardNumberElement),
            billing_details: {
              name: cardHolderName,
            },
          },
          return_url: window.location.origin + "/payment/success",
        }
      );

      if (error) {
        throw error;
      }

      if (paymentIntent.status === "succeeded") {
        setPaymentSuccess(true);
        if (type === "subscription") {
          setTimeout(() => {
            router.push("/dashboard/subscription");
            refetch();
          }, 3000);
        } else {
          setTimeout(() => {
            router.push("/dashboard");
            refetch();
          }, 3000);
        }
      }
    } catch (err) {
      console.error("Payment error:", err);
      setErrorMessage(err.message || "Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="max-w-2xl mx-auto border border-green-500 rounded-xl shadow-lg p-8 text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Payment Successful!
        </h2>
        <p className="text-gray-600 mb-6">
          Your payment of ${price} has been processed successfully.
        </p>
        <p className="text-sm text-gray-500">You&apos;ll be redirected shortly...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto border border-[#004d49] rounded-xl shadow-lg p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Payment Details</h2>
        <Lock className="text-gray-500" size={24} />
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Cardholder Name */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <User size={16} />
            Name on Card
          </label>
          <input
            type="text"
            value={cardHolderName}
            onChange={(e) => setCardHolderName(e.target.value)}
            required
            className="w-full border border-gray-300 p-3 rounded-md"
            placeholder="John Doe"
          />
        </div>

        {/* Card Number */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <CreditCard size={16} />
            Card Number
          </label>
          <div className="p-3 border border-gray-300 rounded-md">
            <CardNumberElement options={{ style: inputStyle }} />
          </div>
        </div>

        {/* Expiry + CVC Row */}
        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Expiry Date
            </label>
            <div className="p-3 border border-gray-300 rounded-md">
              <CardExpiryElement options={{ style: inputStyle }} />
            </div>
          </div>

          <div className="w-1/2">
            <label className="text-sm font-medium text-gray-700 mb-1">
              CVC
            </label>
            <div className="p-3 border border-gray-300 rounded-md">
              <CardCvcElement options={{ style: inputStyle }} />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!stripe || isProcessing}
          className={`w-full flex items-center justify-center gap-2 px-6 py-3 text-white font-medium rounded-lg 
            ${
              isProcessing
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#004d49] hover:bg-[#004d49d2] transition-colors"
            }`}
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-t-2 border-b-2 border-white rounded-full animate-spin"></div>
              Processing...
            </>
          ) : (
            <>
              <Lock size={18} />
              {type === "subscription" ? (
                <span>Subscribe Now ${price}</span>
              ) : (
                <span>Pay ${price}</span>
              )}
            </>
          )}
        </button>

        <p className="text-xs text-center text-gray-500 mt-4">
          Your payment is secured with SSL encryption
        </p>
      </form>
    </div>
  );
};

export default StripeCheckoutForm;
