import React, { useEffect } from "react";

import axios from "axios";

import { useParams } from "react-router-dom";

const Payment = () => {

  // order id from url
  const { id } = useParams();

  const handlePayment = async () => {

    try {

      // call backend api
      const res = await axios.post(
        `http://localhost:5000/api/payment/create-order/${id}`
      );

      const razorpayOrder = res.data.order;

      const orderData = res.data.orderData;

      // razorpay configuration
      const options = {

        key: "rzp_test_StEo4TVuVULi6C",

        amount: razorpayOrder.amount,

        currency: razorpayOrder.currency,

        name: "My Ecommerce",

        description: "Order Payment",

        order_id: razorpayOrder.id,

        handler: async function (response) {

          alert("Payment Successful");

          console.log(response);

          /*
            response.razorpay_payment_id
            response.razorpay_order_id
            response.razorpay_signature
          */
        },

        prefill: {
          name: "Customer",
          email: "customer@gmail.com",
          contact: "9999999999",
        },

        notes: {
          orderId: orderData._id,
        },

        theme: {
          color: "#2563eb",
        },
      };

      
      const razorpay = new window.Razorpay(options);

      razorpay.open();

    } catch (error) {

      console.log(error);

      alert("Payment Failed");
    }
  };

  useEffect(() => {
    handlePayment();
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "22px",
        fontWeight: "bold",
      }}
    >
      Opening Razorpay Payment Gateway...
    </div>
  );
};

export default Payment;