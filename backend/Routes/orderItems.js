const express = require("express");
const router = express.Router();
const OrderItem = require("../Models/Order");
const Product = require("../Models/Product");
const User = require("../Models/Users")
const Myorder = require("../Models/Myorder");


router.post("/add-order-item", async (req, res) => {
  try {
    const { user, product, quantity } = req.body;

    
    if (!user || !product || !quantity) {
      return res.status(400).json({
        message: "user, product, quantity are required",
      });
    }

    const qty = Number(quantity);

    if (qty <= 0) {
      return res.status(400).json({
        message: "quantity must be greater than 0",
      });
    }
    const productData = await Product.findById(product);
    if (!productData) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    let orderItem = await OrderItem.findOne({ user, product });

    if (orderItem) {
      orderItem.quantity += qty;
      orderItem.subtotal = orderItem.quantity * productData.price;

      await orderItem.save();

      return res.status(200).json({
        message: "Cart updated successfully",
        data: orderItem,
      });
    }
    const newItem = await OrderItem.create({
      user,
      product,
      quantity: qty,
      subtotal: productData.price * qty,
    });

    return res.status(201).json({
      message: "Item added to cart successfully",
      data: newItem,
    });

  } catch (error) {
    console.log("ADD ORDER ERROR:", error);
    return res.status(500).json({
      message: "Server error",
    });
  }
});

router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const items = await OrderItem.find({ user: userId })
      .populate("product");

    if (!items || items.length === 0) {
      return res.status(404).json({ message: "No items found for this user" });
    }

    return res.status(200).json(items);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
});



router.get("/order-details/:orderid", async (req, res) => {
  try {
    
    const order = await Myorder.findById(req.params.orderid)
      .populate("items.product");


    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json(order);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
});

router.get("/order-items/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    
    const orderItems = await OrderItem.find({ userId });
    console.log(orderItems)

    res.status(200).json(orderItems);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error fetching cart items",
    });
  }
});


router.get('/cart/:id', async (req, res) => {
  try {
    
    const orderItem = await OrderItem.findById(req.params.id)
      .populate('user');  

    
    if (!orderItem) {
      return res.status(404).json({ message: "Order item not found" });
    }

    
    const userId = orderItem.user._id;  

   
    res.json({ userId: userId });
  } catch (error) {
    console.error("Error fetching order item:", error);
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;