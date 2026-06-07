import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Adminlogin = () => {

    const [inputs, setInputs] = useState({
        email: "",
        password: "",
    });

    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    // Handle Input Change
    const change = (e) => {

        const { name, value } = e.target;

        setInputs({
            ...inputs,
            [name]: value,
        });
    };

    // Handle Login
    const submit = async (e) => {

        e.preventDefault();

        setMessage("");

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                inputs
            );

            const user = response.data.user;
            const role = user.role;

            // Allow only admin
            if (role !== "admin") {
                setMessage("You are not an admin");
                return;
            }

            // Store Data
            sessionStorage.setItem("id", user._id);
            sessionStorage.setItem("role", role);

            // Update Header
            window.dispatchEvent(new Event("authChange"));

            // Navigate
            navigate("/dashboard");

        } catch (error) {

            if (error.response?.data?.message) {
                setMessage(error.response.data.message);
            } else {
                setMessage("Invalid Email or Password");
            }
        }
    };

    return (
        <>
            <section id="signup" className="section-p1 section-m1">

                <div className="signup-text">
                    <h4>Admin Login</h4>
                    <p>Manage your admin dashboard.</p>
                </div>

                <div className="signup-form">

                    <form onSubmit={submit}>

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            required
                            value={inputs.email}
                            onChange={change}
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            required
                            value={inputs.password}
                            onChange={change}
                        />

                        <button type="submit" className="normal">
                            Login
                        </button>

                        {/* Error Message */}
                        {message && (
                            <p
                                style={{
                                    color: "red",
                                    marginTop: "10px",
                                    fontSize: "14px",
                                }}
                            >
                                {message}
                            </p>
                        )}

                    </form>

                </div>

            </section>
        </>
    );
};

export default Adminlogin;