"use client";

import { useState } from "react";
import CustomerService from "./CustomerService";

export default function CustomerServiceButton() {

  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}

      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-16 right-6 z-50 bg-[#160053] text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:scale-105 transition"
      >
        <img src="/Images/customer-service.png" alt="Customer Service" className="w-8 h-8" />
      </button>

      {/* Modal */}

      <CustomerService
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}