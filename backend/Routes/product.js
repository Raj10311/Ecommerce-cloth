const express = require("express");
const router = express.Router();
const Product = require("../Models/Product");
const ProductDetail = require("../Models/Product_details")



router.post("/add-product/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    const {
      product_name,
      product_image,
      price,
      category,
      star=5,
      brand,
    } = req.body;

    // ✅ Validation (clean + safe)
    if (
      !product_name ||
      !product_image ||
      !price ||
      !category ||
      !star ||
      !brand
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const product = {
      product_name,
      product_image,
      price,
      category,
      star,
      brand,
      user: userId,
    };

    const result = await Product.create(product);

    res.status(201).json({
      message: "Product added successfully",
      data: result,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

router.delete("/products/:id", async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({
            success: true,
            message: "Product deleted successfully",
            data: deletedProduct
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

router.get("/product/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        const details = await ProductDetail.findOne({
            productid: req.params.id
        });
        

        res.json({
            product,
            details
        });

    } catch (err) {
        
        res.status(500).json({ message: "Server error" });
    }
});

// ✅ UPDATE PRODUCT


module.exports = router;

