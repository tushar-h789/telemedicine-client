"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import StripeCheckoutForm from "./_components/StripeCheckoutForm";
import { useSearchParams } from "next/navigation";
import Timer from "@/components/Timer/Timer";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function Payment() {
  const searchParams = useSearchParams();
  const appointmentId = searchParams.get("appointmentId");
  const slotId = searchParams.get("slotId");
  const priceParam = searchParams.get("price");
  const type = searchParams.get("type");
  const price = priceParam ? Number(priceParam) : 0;

  return (
    <div className="h-screen mt-20">
      <Timer appointmentId={appointmentId} slotId={slotId} />
      <Elements stripe={stripePromise}>
        <StripeCheckoutForm appointmentId={appointmentId} price={price} type={type} />
      </Elements>
    </div>
  );
}
