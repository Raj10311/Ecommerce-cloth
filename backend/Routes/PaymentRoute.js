const express = require("express");

const Razorpay = require("razorpay");

const router = express.Router();

const MyOrder = require("../Models/Myorder");

const razorpay = new Razorpay({
  key_id: "rzp_test_StEo4TVuVULi6C",
  key_secret: "Uz3eNQc8HXk6l5DomLUSMTXm",
});

router.post("/create-order/:id", async (req, res) => {

  try {

    const orderId = req.params.id;

    // find order
    const orderData = await MyOrder.findById(orderId);

    // order not found
    if (!orderData) {

      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // razorpay options
    const options = {

      amount: orderData.total * 100,

      currency: "INR",

      receipt: orderData._id.toString(),
    };

    // create razorpay order
    const razorpayOrder =
      await razorpay.orders.create(options);

    res.status(200).json({

      success: true,

      order: razorpayOrder,

      orderData,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Payment failed",
    });
  }
});

router.put("/payment-success/:id", async (req, res) => {
  try {

    const order = await Myorder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.paymentStatus = "paid";

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Payment status updated successfully",
      order,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

module.exports = router;