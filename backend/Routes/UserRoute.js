const express = require("express");
const router = express.Router();

const User = require("../Models/Users");



router.get("/allusers/:id", async (req, res) => {

    try {

        const adminId = req.params.id;
        
        

        

        const adminUser = await User.findById(adminId);
        
        

        if (!adminUser) {

            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });

        }

        

        if (adminUser.role !== "admin") {

            return res.status(403).json({
                success: false,
                message: "Access Denied. Admin Only"
            });

        }

        

        const users = await User.find();

        res.status(200).json({
            success: true,
            users
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});




router.put("/updateuser/:id", async (req, res) => {

    try {

        const currentUserId = req.body.id; // logged-in user

        const currentUser = await User.findById(currentUserId);

        if (!currentUser) {
            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        // 👇 check admin
        if (currentUser.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access Denied. Admin Only"
            });
        }

        // 👇 target user (who you want to update)
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            success: true,
            updatedUser
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});





router.delete("/deleteuser/:id", async (req, res) => {
    

    try {

        const currentUserId = req.body.id;

        const user = await User.findById(currentUserId);

        

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });

        }

        

        if (user.role !== "admin") {

            return res.status(403).json({
                success: false,
                message: "Access Denied. Admin Only"
            });

        }

        

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "User Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});


module.exports = router;