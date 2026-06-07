const express = require("express");
const router = express.Router();
const ProductDetail = require("../Models/Product_details");
const Product = require("../Models/Product");
const mongoose = require("mongoose");
router.post("/add-product-details", async (req, res) => {
  try {
    const data = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({ message: "Send an array of products" });
    }

    const insertData = [];

    for (let item of data) {
      const { productid, description, size } = item;

      if (!productid || !description || !size) {
        return res.status(400).json({
          message: "All fields are required"
        });
      }

      
      const checkProduct = await Product.findById(productid);

      if (!checkProduct) {
        return res.status(404).json({
          message: `Product not found: ${productid}`
        });
      }

      insertData.push({
        productid: new mongoose.Types.ObjectId(productid),
        description,
        size
      });
    }

    const result = await ProductDetail.insertMany(insertData);

    res.status(201).json({
      message: "Product details added successfully",
      data: result
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error....." });
  }
});



router.get("/product-details", async (req, res) => {
    try {
        const data = await ProductDetail.find().populate("product");
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});



router.get("/product-details/:id", async (req, res) => {
    try {
        const data = await ProductDetail.findById(req.params.id).populate("productid");

        if (!data) {
            return res.json({ message: "Data not found" });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});


//  UPDATE PRODUCT DETAILS



// DELETE PRODUCT DETAILS


module.exports = router;