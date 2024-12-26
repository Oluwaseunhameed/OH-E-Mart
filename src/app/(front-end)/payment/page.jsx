"use client"
import React, { useState } from "react";
import PaymentButton from "@/components/PaymentButton";

const Payment = () => {
  const [paymentStatus, setPaymentStatus] = useState("");

  const handlePaymentSuccess = (reference) => {
    console.log("Payment Successful! Reference:", reference);
    setPaymentStatus("Payment successful! Thank you.");
    // Optionally send the reference to your backend for verification
  };

  const handlePaymentClose = () => {
    console.log("Payment dialog closed");
  };

  const email = "customer@example.com"; // Replace with user's email
  const amount = 5000; // Replace with total amount in Naira

  return (
    <div>
      <h1>Checkout</h1>
      <p>Total Amount: ₦{amount}</p>
      <PaymentButton
        email={email}
        amount={amount}
        onSuccess={handlePaymentSuccess}
        onClose={handlePaymentClose}
      />
      {paymentStatus && <p>{paymentStatus}</p>}
    </div>
  );
};

export default Payment;
