const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./Routes/signup");
const productRoutes = require("./Routes/product");
const productDetailsRoutes = require("./Routes/product_details");
const orderItemRoutes = require("./Routes/orderItems");

const myorderRoutes = require("./Routes/Myorder")
const UserRoute = require("./Routes/UserRoute")
const PaymentRoute = require("./Routes/PaymentRoute")
const cors = require('cors')

const connectDB = require("./Connection/mongoose");

const app = express();


app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
connectDB();


// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/product",productRoutes);
app.use("/api/product-details", productDetailsRoutes);
app.use("/api/order-item", orderItemRoutes);

app.use("/api/addorder", myorderRoutes);
app.use("/api/UserRoute",UserRoute)
app.use("/api/payment",PaymentRoute)




app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});



const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});