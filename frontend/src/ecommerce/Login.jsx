import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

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

            
            if (role !== "user") {
                setMessage("You are not a user please signup");
                return;
            }

            
            sessionStorage.setItem("id", user._id);
            sessionStorage.setItem("role", role);

            
            window.dispatchEvent(new Event("authChange"));

            
            navigate("/shop");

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
                    <h4>Login Your Account</h4>
                    <p>Buy Clothes as per your choice.</p>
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

                        
                        {message && (
                            <p
                                style={{
                                    color: "#fb1d1d",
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

export default Login;