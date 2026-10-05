"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useGetsubscriptionRequestQuery } from "@/src/redux/features/appointment/appointment";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface SubscriptionType {
  orderId: string;  
  name: string; 
  price: string | number;
  status: string;
  aproval: boolean;

}
  

const CompSubscription = () => {
  const router = useRouter();
  const { data, isLoading } = useGetsubscriptionRequestQuery(null);
  const subscriptions = data;

  const handlePayNow = (id: string, price: number) => {
    router.push(
      `/payment?appointmentId=${id}&price=${price}&type=subscription`
    );
  };
  return (
    <Table className="">
      <TableHeader className="">
        <TableRow className="border-none">
          <TableHead className="w-[60px] text-[#cccccc]">No</TableHead>
          <TableHead className="text-[#cccccc]">Coach</TableHead>
          <TableHead className="text-[#cccccc]">Schedule</TableHead>
          <TableHead className="text-[#cccccc]">Price</TableHead>
          <TableHead className="text-[#cccccc]">Approval Status</TableHead>
          <TableHead className="text-[#cccccc]">Subscription Status</TableHead>
          <TableHead className="text-right text-[#cccccc]">Action</TableHead>
        </TableRow>
      </TableHeader>
      {isLoading ? (
        <div className="flex justify-center items-center h-full">
          <Loader2 className="w-4 h-4 animate-spin" />
        </div>
      ) : (
        <TableBody>
          {subscriptions?.map((subscription:SubscriptionType, index: number) => (
            <TableRow
              key={subscription?.orderId}
              className="hover:bg-gray-100 transition border-none"
            >
              <TableCell className="font-medium">{index + 1}</TableCell>
              <TableCell>{subscription?.name}</TableCell>
              <TableCell>Monthly</TableCell>
              <TableCell className="font-semibold text-[#004D49]">
                ${subscription?.price}
              </TableCell>
              <TableCell>
                {subscription?.aproval === false ? (
                  <span className="px-2 py-1 text-sm rounded-full bg-yellow-100 text-yellow-800">
                    Pending
                  </span>
                ) : (
                  <span className="px-2 py-1 text-sm rounded-full bg-green-100 text-green-800">
                    Active
                  </span>
                )}
              </TableCell>
              <TableCell>{subscription?.status}</TableCell>
              <TableCell className="text-right">
                {subscription?.aproval === false ? (
                  <Button
                    disabled
                    className=" disabled:bg-gray-300 text-white cursor-not-allowed"
                  >
                    Pay Now
                  </Button>
                ) : (
                  <>
                    {subscription?.status === "CONFIRMED" ? (
                      <Button  className="bg-[#fd804e] text-white">
                        Subscribed
                      </Button>
                    ) : (
                      <Button
                        onClick={() =>
                          handlePayNow(
                            subscription?.orderId,
                            subscription?.price as number
                          )
                        }
                        className="bg-[#004D49] text-white cursor-pointer"
                      >
                        Pay Now
                      </Button>
                    )}
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      )}
    </Table>
  );
};

export default CompSubscription;
