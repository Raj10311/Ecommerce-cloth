
const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
    
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true

    },
    
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    subtotal: {
        type: Number,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("OrderItem", orderItemSchema);