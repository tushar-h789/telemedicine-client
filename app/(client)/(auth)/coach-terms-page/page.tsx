"use client";

import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="relative w-full min-h-screen bg-gray-100 overflow-hidden py-8 md:py-20 px-4 sm:px-8">
      <div className="absolute inset-0 backdrop-blur-lg bg-[#040823]/[0.34]"></div>

      <div className="relative w-full max-w-[95%] sm:max-w-[85%] md:max-w-[1200px] mx-auto p-6 sm:p-8 bg-white shadow-lg rounded-lg">
        <h1 className="text-4xl md:text-5xl font-normal dmSerif text-[#004D49]">
          Agreement to Terms and Conditions
        </h1>
        <p className="mt-4 text-lg inter">Welcome to Tive COACHING</p>
        <p className="mt-4 text-lg inter">
          By joining our platform as a coach, you agree to operate under the terms outlined below. Please read the agreement carefully before proceeding.
        </p>

        <h2 className="text-4xl md:text-5xl font-normal dmSerif mt-7 text-[#004D49]">
          Terms and Conditions for Coaches
        </h2>

        <h3 className="text-xl md:text-2xl font-semibold inter mt-4 text-[#58545E] mb-4">
          Independent Contractor Acknowledgment
        </h3>
        <ul className="list-disc text-lg inter list-inside text-[#58545E] leading-[180%]">
          <li className="pb-4">
            By signing up, you confirm that you are operating as an independent contractor, not an employee or representative of Tive COACHING.
          </li>
          <li>You are solely responsible for your business operations, including taxes, licenses, and compliance with applicable laws.</li>
        </ul>

        <h3 className="text-xl md:text-2xl font-semibold mt-7 mb-4 text-[#58545E]">Service Delivery and Accountability</h3>
        <ul className="list-disc text-lg inter list-inside text-[#58545E] leading-[180%]">
          <li className="pb-4">You acknowledge that all coaching services provided to clients are at your own discretion and risk.</li>
          <li>The quality and accuracy of your services are your responsibility, and Tive COACHING is not liable for any client outcomes.</li>
        </ul>

        <h3 className="text-xl md:text-2xl font-semibold mt-7 mb-4 text-[#58545E]">Release of Liability</h3>
        <ul className="list-disc text-lg inter list-inside text-[#58545E] leading-[180%]">
          <li>You agree to release Tive COACHING from all claims, disputes, or liabilities related to your coaching services or client interactions.</li>
          <li>You assume full responsibility for any risks or harm resulting from your coaching advice or actions.</li>
        </ul>

        <h3 className="text-xl md:text-2xl font-semibold mt-7 mb-4 text-[#58545E]">Compliance with Laws and Regulations</h3>
        <ul className="list-disc text-lg inter list-inside text-[#58545E] leading-[180%]">
          <li>You certify that you hold the necessary qualifications and certifications required by law to provide coaching services.</li>
          <li>You agree to maintain professional and ethical standards in all interactions.</li>
        </ul>

        <h3 className="text-xl md:text-2xl font-semibold mt-7 mb-4 text-[#58545E]">Indemnification</h3>
        <ul className="list-disc text-lg inter list-inside text-[#58545E] leading-[180%]">
          <li>You agree to indemnify and defend Tive COACHING against any claims, damages, or expenses resulting from your negligence or breach of this agreement.</li>
        </ul>

        <h3 className="text-xl md:text-2xl font-semibold mt-7 mb-4 text-[#58545E]">Non-Employee Benefits</h3>
        <ul className="list-disc text-lg inter list-inside text-[#58545E] leading-[180%]">
          <li>You acknowledge that you are not entitled to employee benefits such as health insurance, worker’s compensation, or unemployment benefits.</li>
        </ul>

        <h3 className="text-xl md:text-2xl font-semibold mt-7 mb-4 text-[#58545E]">Platform Termination Rights</h3>
        <ul className="list-disc text-lg inter list-inside text-[#58545E] leading-[180%]">
          <li>Tive COACHING reserves the right to remove you from the platform at any time, with or without cause or prior notice.</li>
          <li>Termination does not absolve you of obligations to existing clients or the company.</li>
        </ul>

        <h2 className="text-4xl md:text-5xl font-normal mt-7 dmSerif text-[#004D49]">Acknowledgment and Agreement</h2>
        <h3 className="text-lg md:text-xl font-semibold mt-7 mb-4 text-[#58545E]">
          By checking the box below and signing this form, you confirm that:
        </h3>
        <ul className="list-disc text-lg inter list-inside text-[#58545E] leading-[180%]">
          <li>You agree to comply with these terms as a condition of using the platform.</li>
        </ul>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button className="w-full sm:w-auto px-4 py-2 border border-gray-400 rounded-4xl hover:text-white hover:bg-[#004D49] transition">
            Not right now
          </button>
          <button className="w-full sm:w-auto px-4 py-2 bg-[#1E3A32] text-white rounded-4xl hover:bg-white hover:text-black hover:border">
            I agree with terms
          </button>
        </div>
      </div>



      
    </div>
  );
};

export default TermsAndConditions;
