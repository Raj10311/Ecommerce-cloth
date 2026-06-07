const express = require("express");
const router = express.Router();

const OrderItem = require("../Models/Order");
const Myorder = require("../Models/Myorder");
const User = require("../Models/Users")

router.post("/checkout", async (req, res) => {
  try {
    const { userId } = req.body;


    const cartItems = await OrderItem.find({ user: userId });

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }
    const total = cartItems.reduce((sum, item) => {
      return sum + (item.subtotal || 0);
    }, 0);


    const order = await Myorder.create({
      user: userId,

      items: cartItems.map((item) => ({
        product: item.product,
        quantity: item.quantity,
        subtotal: item.subtotal,
      })),

      total,
      status: "pending",
    });


    await OrderItem.deleteMany({ user: userId });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

  } catch (err) {
    console.error("Checkout Error:", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Server Error",
    });
  }
});



router.get("/history/:userId", async (req, res) => {
  try {

    const orders = await Myorder.find({ user: req.params.userId })
      .populate({
        path: "items",
        populate: {
          path: "product",
        },
      })
      .sort({ createdAt: -1 });
    console.log(orders);

    return res.status(200).json({
      success: true,
      orders,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const order = await Myorder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({
      message: "Server error",
    });
  }
});


router.get("/allorders/:id", async (req, res) => {

  try {


    const user = await User.findById(req.params.id);


    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User Not Found"
      });

    }


    if (user.role !== "admin") {

      return res.status(403).json({
        success: false,
        message: "Access Denied"
      });

    }


    const orders = await Myorder.find()

      .populate("user", "name email")

      .populate({
        path: "items.product",
        model: "Product"
      })

      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});

router.put("/updateorder/:orderId", async (req, res) => {

  try {

    const { userId, status } = req.body;


    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }


    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only"
      });
    }


    const order = await Myorder.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }


    order.status = status;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


router.delete("/deleteorder/:orderId", async (req, res) => {

  try {

    const { userId } = req.body;


    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }


    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only"
      });
    }


    const order = await Myorder.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }


    await Myorder.findByIdAndDelete(req.params.orderId);

    res.status(200).json({
      success: true,
      message: "Order deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});
//payment





module.exports = router;
