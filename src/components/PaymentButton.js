"use client"
import React from "react";
import { PaystackButton } from "react-paystack";

const PaymentButton = ({ email, amount, onSuccess, onClose, currency, className = "", type }) => {
  const publicKey = process.env.PAYSTACK_PUBLIC_KEY; // Replace with your Paystack Public Key

  const componentProps = {
    email,
    amount: amount * 100, // Convert amount to kobo (Paystack uses kobo)
    publicKey,
    text: "Proceed to Payment",
    onSuccess, // Callback after successful payment
    onClose,   // Callback when payment modal is closed
    currency,
    className
  };

  return (
    <PaystackButton
      {...componentProps}
      className={className} // Add TailwindCSS classes
      type={type || "button"} // Default to "button" if no type is provided
    />
  );
};

export default PaymentButton;
