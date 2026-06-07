const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../Models/Users");


router.post("/signup", async (req, res) => {

    try {
        const { name, email, location, password, role } = req.body;

        if (!name || !email || !location || !password) {
            return res.json({ message: "All fields are required" });
        }

        if (password.length < 6) {
            return res.json({ message: "Password must be at least 6 characters" });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.json({ message: "Email already registered" });
        }

        const hash = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            location,
            password: hash,
            role: role || "user"   // 👈 important line
        });

        await newUser.save();

        res.json({ message: "Signup successful" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});


router.post("/login", async (req, res) => {

    try {
        const { email, password } = req.body;


        if (!email || !password) {
            return res.json({ message: "All fields are required" });
        }


        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ message: "Invalid email or password" });
        }


        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ message: "Invalid email or password" });
        }


        res.json({
            message: "Login successful",
            user: {
                _id: user._id,        // 🔥 important fix

                email: user.email,
                
                role:user.role
            }

        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
