'use client';

import { useState } from 'react';
import { FaEye, FaTrash } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

interface BillingItem {
  no: string;
  invoice: string;
  createdDate: string;
  amount: string;
  plan: string;
  status: string;
  userName: string;
  userId: string;
  service: string;
  date: string;
  payingTime: string;
  payingOption: string;
  cardInfo: string;
}

const billingData = [
  {
    no: "01",
    invoice: "Invoice#129810",
    createdDate: "25 Dec 2023",
    amount: "$149.99",
    plan: "Professional Plan",
    status: "Success",
    userName: "Isagi Yoichi",
    userId: "#FUP121312424",
    service: "Health Coach",
    date: "25 Dec 2023",
    payingTime: "08:00 AM",
    payingOption: "Visa Card",
    cardInfo: "1234 6543 6788",
  },
  {
    no: "02",
    invoice: "Invoice#129811",
    createdDate: "05 Jul 2023",
    amount: "$149.99",
    plan: "Professional Plan",
    status: "Success",
    userName: "John Doe",
    userId: "#FUP987654321",
    service: "Fitness Trainer",
    date: "05 Jul 2023",
    payingTime: "10:00 AM",
    payingOption: "MasterCard",
    cardInfo: "9876 5432 2100",
  },
];

const Billing = () => {
  const [selectedBilling, setSelectedBilling] = useState<BillingItem | null>(null);

  return (
    <div className="bg-[#ffffff] rounded-[12px] p-[18px]">
      <div className="flex justify-between">
        <h2 className="text-2xl dmSerif font-normal leading-9 text-green-900">
          Billing History
        </h2>
      </div>

      {/* Table Container */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left">
              <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">No</th>
              <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Invoices</th>
              <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Created Date</th>
              <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Amount</th>
              <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Plan</th>
              <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Status</th>
              <th className="p-2 inter text-[14px] font-normal text-[#C9C9C9]">Action</th>
            </tr>
          </thead>
          <tbody>
            {billingData.map((item, index) => (
              <tr
                key={index}
                className="text-gray-800 inter font-normal text-[14px] cursor-pointer hover:bg-gray-100"
                
              >
                <td className="p-3 inter font-bold">{item.no}</td>
                <td onClick={() => setSelectedBilling(item)} className="p-3 text-blue-500 cursor-pointer">{item.invoice}</td>
                <td className="p-3">{item.createdDate}</td>
                <td className="p-3">{item.amount}</td>
                <td className="p-3">{item.plan}</td>
                <td className="p-3">
                  <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm">
                    {item.status}
                  </span>
                </td>
                <td className="p-3 flex gap-3">
                  <button className="text-[#004D49] hover:text-[#00332F] transition">
                    <FaEye size={18} />
                  </button>
                  <button className="text-red-600 hover:text-red-800 transition">
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Billing Details Modal */}
      {selectedBilling && (
        <div className="fixed inset-0 bg-black/20 flex justify-center items-center p-4">
          <div className="bg-white rounded-[20px] p-[48px] w-[40%] relative">
            <div className="flex justify-between items-center py-4">
              <h2 className="text-[20px] inter leading-[30px] font-semibold">Billing Details</h2>
              <button onClick={() => setSelectedBilling(null)}>
                <IoMdClose size={24} className="text-gray-600 hover:text-gray-800" />
              </button>
            </div>
            <div className="text-sm space-y-2">
              <div className="flex justify-between items-center mb-4">
                <p className="inter text-[16px] leading-6 text-[#1E1E1E]">User ID:</p>
                <p className="inter text-[16px] leading-6 text-[#1E1E1E] font-semibold">{selectedBilling.userId}</p>
              </div>

              <div className="flex justify-between items-center mb-4">
                <p className="inter text-[16px] leading-6 text-[#1E1E1E]">Service:</p>
                <p className="inter text-[16px] leading-6 text-[#1E1E1E] font-semibold">{selectedBilling.service}</p>
              </div>

              <div className="flex justify-between items-center mb-4">
                <p className="inter text-[16px] leading-6 text-[#1E1E1E]">Status:</p>
                <p className="inter text-[16px] leading-6 text-[#1E1E1E] font-semibold">{selectedBilling.status}</p>
              </div>

              <div className="flex justify-between items-center mb-4">
                <p className="inter text-[16px] leading-6 text-[#1E1E1E]">Date:</p>
                <p className="inter text-[16px] leading-6 text-[#1E1E1E] font-semibold">{selectedBilling.date}</p>
              </div>

              <div className="flex justify-between items-center mb-4">
                <p className="inter text-[16px] leading-6 text-[#1E1E1E]">Paying Time:</p>
                <p className="inter text-[16px] leading-6 text-[#1E1E1E] font-semibold">{selectedBilling.payingTime}</p>
              </div>

              <div className="flex justify-between items-center mb-4">
                <p className="inter text-[16px] leading-6 text-[#1E1E1E]">Amount:</p>
                <p className="inter text-[16px] leading-6 text-[#1E1E1E] font-semibold">{selectedBilling.amount}</p>
              </div>

              <div className="flex justify-between items-center mb-4">
                <p className="inter text-[16px] leading-6 text-[#1E1E1E]">Paying Option:</p>
                <p className="inter text-[16px] leading-6 text-[#1E1E1E] font-semibold">{selectedBilling.payingOption}</p>
              </div>

              <div className="flex justify-between items-center mb-4">
                <p className="inter text-[16px] leading-6 text-[#1E1E1E]">Card Information:</p>
                <p className="inter text-[16px] leading-6 text-[#1E1E1E] font-semibold">{selectedBilling.cardInfo}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;
