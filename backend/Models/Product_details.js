const mongoose = require("mongoose");

const productDetailsSchema = new mongoose.Schema(
  {
    productid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    description: {
      type: String,
      required: true
    },

    size: {
      type: [String],
      enum: ["XL", "XXL", "Small", "Large", "S", "M", "L"],
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ProductDetail", productDetailsSchema);