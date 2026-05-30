import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./Payment.css";

const Payment = ({ userId, amount, modules, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.id = "razorpay-sdk"; // Add an ID
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

  const handlePayment = async () => {
    setLoading(true);
    setStatus("");

    const res = await loadRazorpayScript();

    if (!res) {
      alert("Razorpay SDK failed to load");
      setLoading(false);
      return;
    }

    try {
      // ✅ STEP 1: Create Order
      const orderRes = await axios.post(
        "http://localhost:8081/api/payment/create-order",
        {
          userId,
          amount,
          modules,
        }
      );

      const { orderId, amount: backendAmount, currency } = orderRes.data;

      // ✅ STEP 2: Open Razorpay
      const options = {
        key: "rzp_test_SudWVUa28AvkcF",
        amount: backendAmount,
        currency,
        name: "InterviewIQ",
        description: "Module Purchase",
        order_id: orderId,

        handler: async function (response) {
          try {
            await axios.post(
              "http://localhost:8081/api/payment/verify",
              {
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                userId,
                amount,
                modules,
              }
            );

            setStatus("✅ Payment Successful!");
            setLoading(false);
            onSuccess && onSuccess();

          } catch (err) {
            alert("Verification failed");
            setStatus("❌ Payment verification failed");
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setStatus("❌ Payment cancelled");
            setLoading(false);
          }
        },

        prefill: {
          name: localStorage.getItem("userName") || "User",
          email: localStorage.getItem("userEmail") || "test@gmail.com",
        },

        theme: {
          color: "#fbbf24",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
      alert("Order creation failed");
      setStatus("❌ Payment failed");
      setLoading(false);
    }
  };

  return (
    <div className="payment-container">
      <h2>Complete Your Purchase</h2>

      <div className="payment-details">
        <p><strong>Total:</strong> ₹{amount}</p>
        <p><strong>Modules:</strong> {modules.join(", ")}</p>
      </div>

      {/* 👇 Still keeping button as backup */}
     <button
  className="pay-btn"
  onClick={handlePayment}
  disabled={loading}
>
  {loading ? "Processing..." : "Pay Now"}
</button>

      {status && <p className="payment-status">{status}</p>}
    </div>
  );
};

export default Payment;